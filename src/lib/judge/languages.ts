export type JudgeLanguage = "python" | "javascript" | "java" | "cpp";

export const JUDGE_LANGUAGES: { id: JudgeLanguage; label: string }[] = [
  { id: "python", label: "Python" },
  { id: "javascript", label: "JavaScript" },
  { id: "java", label: "Java" },
  { id: "cpp", label: "C++" },
];

// The judge shells out to python3 / node / javac / g++. A local machine has all four;
// Vercel's serverless runtime ships Node only, so the other three fail with
// "command not found" no matter what the editor offers. NEXT_PUBLIC_HOSTED_JUDGE is set
// from the VERCEL build variable in next.config.ts, so this needs no manual configuration.
// ponytail: gating the picker is the honest small fix. Routing execution through a judge
// service (Piston/Judge0) would make all four work hosted and delete the exec path.
export const IS_HOSTED_JUDGE = process.env.NEXT_PUBLIC_HOSTED_JUDGE === "1";

export const HOSTED_LANGUAGES: JudgeLanguage[] = ["javascript"];

export function isLanguageRunnable(language: string): boolean {
  if (!JUDGE_LANGUAGES.some((l) => l.id === language)) return false;
  if (!IS_HOSTED_JUDGE) return true;
  return HOSTED_LANGUAGES.includes(language as JudgeLanguage);
}
