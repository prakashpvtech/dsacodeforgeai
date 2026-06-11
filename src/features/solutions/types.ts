export type SupportedLanguage = "java" | "python" | "cpp" | "javascript" | "c" | "go";

export interface SolutionApproach {
  id: string;
  type: "BRUTE_FORCE" | "BETTER" | "OPTIMAL";
  language: SupportedLanguage;
  code: string;
  timeComplexity: string;
  spaceComplexity: string;
  explanation: string;
}

export interface PerformanceMetrics {
  timeComplexityStr: string;
  spaceComplexityStr: string;
  executionEfficiencyScore: number; // 0-100
  optimizationScore: number;        // 0-100
  readabilityScore: number;         // 0-100
  interviewQualityScore: number;    // 0-100
}

export interface SolutionEditorial {
  intuition: string;
  algorithmExplanation: string;
  dryRun: string;
  edgeCases: string[];
  interviewTips: string[];
}

export interface TestValidationReport {
  sampleTestsPassed: boolean;
  hiddenTestsPassed: boolean;
  edgeCasesPassed: boolean;
  stressTestsPassed: boolean;
  isValidated: boolean;
  lastValidatedAt: number;
}

export interface OfficialSolution {
  id: string;
  problemId: string;
  status: "DRAFT" | "VERIFIED" | "PUBLISHED" | "HIDDEN";
  isLocked: boolean;
  bestKnownTime: string;
  bestKnownSpace: string;
  algorithmUsed: string;
  dataStructuresUsed: string[];
  approaches: SolutionApproach[];
  editorial: SolutionEditorial;
  performance: PerformanceMetrics;
  validation: TestValidationReport;
  version: number;
  lastUpdated: number;
}
