import { exec } from "child_process";
import fs from "fs/promises";
import path from "path";
import os from "os";

export interface SandboxResult {
  stdout: string;
  stderr: string;
  compileError?: string;
  runtimeError?: string;
  timeMs: number;
}

// Basic regex denylist for Beta (No Docker) — blocks trivial OS command execution and
// filesystem access. Regex literals, not new RegExp(string): a malformed pattern then fails
// the build instead of throwing on every request, and the escaping stays readable.
// ponytail: a denylist is not a sandbox. Real isolation needs a container or a judge
// service (Piston/Judge0); this only stops the obvious cases.
export const securityChecks = [
  { lang: "python", pattern: /import\s+(os|sys|subprocess|shutil|pathlib)|from\s+(os|sys|subprocess|shutil|pathlib)|__import__|eval\s*\(|exec\s*\(/i },
  { lang: "javascript", pattern: /require\s*\(['"](child_process|fs|os|path)['"]\)|import\s+.*from\s+['"](child_process|fs|os|path)['"]|eval\s*\(/i },
  { lang: "java", pattern: /java\.lang\.Runtime|java\.io|ProcessBuilder|System\.exit/i },
  { lang: "cpp", pattern: /<stdlib\.h>|system\s*\(|exec\s*\(|fork\s*\(|<unistd\.h>|<windows\.h>/i },
];

// userCode is the untrusted submission and is what the denylist must scan. Scanning
// wrapperCode instead blocks every Python submission, because the generated harness opens
// with "import json / import sys" and trips the python pattern on its own preamble.
export async function executeInSandbox(language: string, wrapperCode: string, userCode: string, timeLimitMs: number = 2000): Promise<SandboxResult> {
  const sandboxId = `exec-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
  const tempDir = path.join(os.tmpdir(), "codeforge", sandboxId);

  const check = securityChecks.find(c => c.lang === language);
  if (check && check.pattern.test(userCode)) {
    console.warn(`[SECURITY] Blocked malicious code in ${language}:`, userCode.substring(0, 100) + "...");
    return {
      stdout: "",
      stderr: "",
      runtimeError: "Security Error: Blocked usage of restricted modules or functions.",
      timeMs: 0
    };
  }

  await fs.mkdir(tempDir, { recursive: true });

  try {
    if (language === "python") {
      const filePath = path.join(tempDir, "solution.py");
      await fs.writeFile(filePath, wrapperCode);
      return await runCommand(`python3 ${filePath}`, tempDir, timeLimitMs);
    } 
    
    else if (language === "javascript") {
      const filePath = path.join(tempDir, "solution.js");
      await fs.writeFile(filePath, wrapperCode);
      return await runCommand(`node ${filePath}`, tempDir, timeLimitMs);
    } 
    
    else if (language === "java") {
      const filePath = path.join(tempDir, "Main.java");
      await fs.writeFile(filePath, wrapperCode);
      
      const compileRes = await runCommand(`javac Main.java`, tempDir, 5000);
      if (compileRes.runtimeError) {
        return { ...compileRes, compileError: compileRes.runtimeError, runtimeError: undefined };
      }
      
      return await runCommand(`java Main`, tempDir, timeLimitMs);
    } 
    
    else if (language === "cpp") {
      const filePath = path.join(tempDir, "solution.cpp");
      await fs.writeFile(filePath, wrapperCode);
      
      const compileRes = await runCommand(`g++ -O2 solution.cpp -o solution`, tempDir, 5000);
      if (compileRes.runtimeError) {
        return { ...compileRes, compileError: compileRes.runtimeError, runtimeError: undefined };
      }
      
      return await runCommand(`./solution`, tempDir, timeLimitMs);
    } 
    
    else {
      throw new Error(`Unsupported language for sandbox: ${language}`);
    }
  } finally {
    // Cleanup
    try {
      await fs.rm(tempDir, { recursive: true, force: true });
    } catch (e) {
      console.error("Failed to cleanup sandbox directory", e);
    }
  }
}

function runCommand(command: string, cwd: string, timeout: number): Promise<SandboxResult> {
  return new Promise((resolve) => {
    const startTime = Date.now();
    
    exec(command, { cwd, timeout, maxBuffer: 1024 * 1024 }, (error, stdout, stderr) => {
      const timeMs = Date.now() - startTime;
      
      if (error) {
        if (error.killed) {
          console.warn(`[SANDBOX] Execution killed (timeout ${timeout}ms) for ${command}`);
          resolve({
            stdout: stdout.toString(),
            stderr: stderr.toString(),
            runtimeError: `Time Limit Exceeded (${timeout}ms)`,
            timeMs
          });
          return;
        }
        resolve({
          stdout: stdout.toString(),
          stderr: stderr.toString(),
          runtimeError: error.message || stderr.toString(),
          timeMs
        });
        return;
      }
      
      resolve({
        stdout: stdout.toString(),
        stderr: stderr.toString(),
        timeMs
      });
    });
  });
}
