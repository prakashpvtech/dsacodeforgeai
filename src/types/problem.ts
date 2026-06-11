export interface ProblemMetadata {
  functionName: string;
  returnType: string;
  parameters: { name: string; type: string }[];
  supportedLanguages: string[];
  expectedComplexity: { time: string; space: string };
  outputType: string;
  comparator: "array" | "boolean" | "float" | "tree" | "exact" | "unordered-array" | "string" | "integer";
  version: number;
  status: "Draft" | "Published" | "Archived";
}

export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isSample: boolean;
  isHidden?: boolean;
  explanation?: string;
}

export interface Problem {
  id: string;
  title: string;
  slug: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  acceptanceRate: number;
  category: string;
  timeLimitMs: number;
  memoryLimitKb: number;
  
  // NEW Metadata System
  metadata: ProblemMetadata;

  starterCode: {
    python: string;
    javascript: string;
    java: string;
    cpp: string;
    go?: string;
  };
  solutionCode: {
    python: string;
    javascript: string;
    java: string;
    cpp: string;
    go?: string;
  };
  
  constraints: string[];
  hints: string[];
  editorial?: string;
  testCases: TestCase[];
  
  // Admin / CMS fields
  isPublished?: boolean;
  isArchived?: boolean;
  solutionVerificationStatus?: 'Missing' | 'Draft' | 'Verified';
  adminSolutions?: {
    editorialText: string;
    complexity: {
      brute: { time: string, space: string };
      better: { time: string, space: string };
      optimal: { time: string, space: string };
    };
    code: {
      python: { brute: string; better: string; optimal: string };
      java: { brute: string; better: string; optimal: string };
      cpp: { brute: string; better: string; optimal: string };
      javascript: { brute: string; better: string; optimal: string };
      go: { brute: string; better: string; optimal: string };
    };
  };
}

export interface Submission {
  id: string;
  userId: string;
  problemId: string;
  language: string;
  code: string;
  status: "Accepted" | "Wrong Answer" | "Time Limit Exceeded" | "Memory Limit Exceeded" | "Runtime Error" | "Compilation Error" | "Pending";
  runtimeMs?: number;
  memoryKb?: number;
  testCasesPassed: number;
  totalTestCases: number;
  submittedAt: Date;
  compileError?: string;
  runtimeError?: string;
}
