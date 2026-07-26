"use client";

import { useState, useCallback } from "react";
import { Problem, Submission } from "@/types/problem";
import { PROBLEMS } from "@/lib/problems-data";
import { useAuth } from "@/features/auth/AuthProvider";
import { IS_HOSTED_JUDGE, JudgeLanguage } from "@/lib/judge/languages";

export interface RunResults {
  passed: boolean;
  compileError?: string;
  runtimeError?: string;
  results: {
    input: string;
    expected: string;
    actual: string;
    passed: boolean;
    explanation?: string;
  }[];
  debugInfo?: {
    userCode: string;
    wrapperCode: string;
    funcName: string;
    inputPassed: string;
    returnedValue: string;
    serializedValue: string;
    expectedValue: string;
    comparisonResult: boolean;
  };
}

export function useProblem(slug: string) {
  const { authState } = useAuth();
  const [problem] = useState<Problem | undefined>(() =>
    PROBLEMS.find((p) => p.slug === slug)
  );

  const [code, setCode] = useState<string>(() => {
    if (!problem) return "";
    return problem.starterCode.python; // Default to Python
  });

  // Default to a language the current deployment can actually run — python has no runtime
  // on serverless, so starting there would greet hosted visitors with a broken editor.
  const [language, setLanguage] = useState<JudgeLanguage>(IS_HOSTED_JUDGE ? "javascript" : "python");
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [currentSubmission, setCurrentSubmission] = useState<Submission | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [runResults, setRunResults] = useState<RunResults | null>(null);

  const [hintsUsed, setHintsUsed] = useState(0);
  const [solutionRevealed, setSolutionRevealed] = useState(false);

  // Handle language change, updating starter code template
  const handleLanguageChange = useCallback(
    (newLang: "python" | "javascript" | "java" | "cpp") => {
      setLanguage(newLang);
      if (problem) {
        setCode(problem.starterCode[newLang]);
      }
    },
    [problem]
  );

  // Core execution engine
  const executeCode = useCallback(async (isSubmit: boolean): Promise<RunResults> => {
    if (!problem) {
      return { passed: false, results: [] };
    }

    try {
      const response = await fetch("/api/judge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: problem.slug,
          language,
          code,
          submit: isSubmit
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return {
          passed: false,
          runtimeError: `API Error: ${errorData.error || response.statusText}`,
          results: []
        };
      }
      const data = await response.json();
      return data as RunResults;
    } catch (err: any) {
      return {
        passed: false,
        runtimeError: `Network Error: ${err.message || err}`,
        results: []
      };
    }
  }, [problem, code, language]);

  // Simulate running the code on sample test cases
  const runCode = useCallback(async () => {
    if (!problem) return;
    setIsRunning(true);
    setRunResults(null);

    const execResults = await executeCode(false);
    setRunResults(execResults);
    setIsRunning(false);
  }, [problem, executeCode]);

  // Simulate submitting the code against all test cases (hidden & visible)
  const submitCode = useCallback(async () => {
    if (!problem) return;
    setIsSubmitting(true);
    setCurrentSubmission(null);

    const execResults = await executeCode(true);
    const passed = execResults.passed && !execResults.compileError && !execResults.runtimeError;

    let status: Submission["status"] = "Wrong Answer";
    if (execResults.compileError) status = "Compilation Error";
    else if (execResults.runtimeError) status = "Runtime Error";
    else if (passed) status = "Accepted";

    const newSubmission: Submission = {
      id: Math.random().toString(36).substring(7),
      userId: authState.userId || "anonymous",
      problemId: problem.id,
      language,
      code,
      status,
      runtimeMs: passed ? Math.floor(Math.random() * 80) + 10 : undefined,
      memoryKb: passed ? Math.floor(Math.random() * 5000) + 30000 : undefined,
      testCasesPassed: passed 
        ? problem.testCases.length 
        : execResults.results.filter((r) => r.passed).length,
      totalTestCases: problem.testCases.length,
      submittedAt: new Date(),
      compileError: execResults.compileError,
      runtimeError: execResults.runtimeError,
    };

    setSubmissions((prev) => [newSubmission, ...prev]);
    setCurrentSubmission(newSubmission);
    setIsSubmitting(false);

    // Update global state or trigger events if accepted
    if (passed) {
      const xpBase = problem.difficulty === "Easy" ? 10 : problem.difficulty === "Medium" ? 20 : 40;
      let multiplier = 1.0;
      if (solutionRevealed) multiplier = 0.1;
      else if (hintsUsed >= 3) multiplier = 0.5;
      else if (hintsUsed >= 1) multiplier = 0.8;

      const xpEarned = Math.floor(xpBase * multiplier);
      
      // Dispatch custom event to update dashboard/sidebar XP in real time
      const event = new CustomEvent("xpEarned", { detail: { xp: xpEarned } });
      window.dispatchEvent(event);
    }
    
    return passed;
  }, [problem, code, language, hintsUsed, solutionRevealed, executeCode]);

  return {
    problem,
    code,
    setCode,
    language,
    handleLanguageChange,
    submissions,
    currentSubmission,
    isRunning,
    isSubmitting,
    runResults,
    runCode,
    submitCode,
    hintsUsed,
    setHintsUsed,
    solutionRevealed,
    setSolutionRevealed,
  };
}
