import { NextRequest, NextResponse } from "next/server";
import { executeInSandbox } from "@/lib/judge/sandbox";
import { generateWrapperCode } from "@/lib/judge/wrapper-generator";
import { compareOutputs } from "@/lib/judge/comparators";
import { JUDGE_LANGUAGES, isLanguageRunnable } from "@/lib/judge/languages";
import { PROBLEMS } from "@/lib/problems-data";

// In-memory rate limiting for beta mitigation
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const limitData = rateLimitMap.get(ip);
  if (!limitData || now > limitData.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + 60000 }); // 60s window
    return true;
  }
  if (limitData.count > 20) return false; // 20 requests per minute
  limitData.count++;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { slug, language, code, submit } = body;

    if (!slug || !language || !code) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Security: Validate payload size and types
    if (typeof code !== "string" || code.length > 50000) {
      return NextResponse.json({ error: "Payload too large or invalid" }, { status: 400 });
    }
    if (typeof language !== "string" || !JUDGE_LANGUAGES.some((l) => l.id === language)) {
      return NextResponse.json({ error: "Unsupported language" }, { status: 400 });
    }
    // Fail with an explanation rather than surfacing "python3: command not found" from the
    // shell when the runtime is simply absent on this deployment.
    if (!isLanguageRunnable(language)) {
      return NextResponse.json(
        { error: `${language} is not available on the hosted demo, which runs JavaScript only. Clone the repo to run it locally.` },
        { status: 400 }
      );
    }

    // Security: Basic IP rate limiting
    const ip = req.headers.get("x-forwarded-for") || (req as any).ip || "unknown";
    if (!checkRateLimit(ip)) {
      console.warn(`Rate limit exceeded for IP: ${ip}`);
      return NextResponse.json({ error: "Rate limit exceeded. Please wait a minute." }, { status: 429 });
    }

    const problem = PROBLEMS.find((p) => p.slug === slug);
    if (!problem) {
      return NextResponse.json({ error: "Problem not found" }, { status: 404 });
    }

    const targetCases = submit ? problem.testCases : problem.testCases.filter(tc => tc.isSample);
    
    // We will execute each testcase one by one
    // In a real production system, you might batch these into a single execution to save overhead.
    
    const results = [];
    let allPassed = true;
    let compileError = undefined;
    let runtimeError = undefined;
    
    // Create a debug wrapper for the first test case
    let debugInfo: any = undefined;

    for (let i = 0; i < targetCases.length; i++) {
      runtimeError = undefined;
      const tc = targetCases[i];
      const parsedInputs = tc.input.split("\n").map(line => {
        try {
          const trimmed = line.trim();
          if (!trimmed) return undefined;
          return JSON.parse(trimmed);
        } catch {
          const trimmed = line.trim();
          if (!isNaN(Number(trimmed))) return Number(trimmed);
          if (trimmed.startsWith('"') && trimmed.endsWith('"')) return trimmed.slice(1, -1);
          return trimmed;
        }
      }).filter(v => v !== undefined);
      
      const wrapperCode = generateWrapperCode(language, code, problem.metadata, parsedInputs);
      
      const sandboxRes = await executeInSandbox(language, wrapperCode, code, 3000);
      
      if (sandboxRes.compileError) {
        compileError = sandboxRes.compileError;
        allPassed = false;
        break; // Stop on compilation error
      }
      
      if (sandboxRes.runtimeError) {
        runtimeError = sandboxRes.runtimeError;
        allPassed = false;
        // Keep the result to show the runtime error on this specific testcase
      }

      // The wrapper prints the serialized JSON to stdout. 
      // Sometimes it might print other things, we should just take the last line or parse it cleanly.
      const stdoutLines = sandboxRes.stdout.trim().split("\n");
      const lastLine = stdoutLines[stdoutLines.length - 1] || "";
      
      let actualVal = "null";
      try {
        // We expect the wrapper to output valid JSON
        if (lastLine) {
            const parsed = JSON.parse(lastLine);
            if (parsed && parsed.error) {
                runtimeError = parsed.error;
                allPassed = false;
            } else {
                actualVal = JSON.stringify(parsed); // Normalize JSON string
            }
        }
      } catch (e) {
        // If it's not valid JSON, just take the raw string
        actualVal = lastLine;
      }
      
      const passed = !runtimeError && compareOutputs(tc.expectedOutput, actualVal, problem.metadata.comparator);
      if (!passed) allPassed = false;
      
      results.push({
        input: tc.input,
        expected: tc.expectedOutput,
        actual: actualVal,
        passed,
        explanation: tc.explanation,
        timeMs: sandboxRes.timeMs
      });

      if (i === 0) {
        debugInfo = {
          userCode: code,
          wrapperCode,
          funcName: problem.metadata.functionName,
          inputPassed: tc.input.replace(/\n/g, ', '),
          returnedValue: actualVal,
          serializedValue: actualVal,
          expectedValue: tc.expectedOutput,
          comparisonResult: passed
        };
      }
    }

    return NextResponse.json({
      passed: allPassed && !compileError && !runtimeError,
      compileError,
      runtimeError,
      results,
      debugInfo
    });

  } catch (error: any) {
    console.error("API Judge Error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
