// IS_HOSTED_JUDGE is read at module load, so each case re-imports with the env it needs.
const loadWith = (hosted: string) => {
  jest.resetModules();
  process.env.NEXT_PUBLIC_HOSTED_JUDGE = hosted;
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return require("../languages") as typeof import("../languages");
};

const original = process.env.NEXT_PUBLIC_HOSTED_JUDGE;
afterAll(() => {
  process.env.NEXT_PUBLIC_HOSTED_JUDGE = original;
});

describe("judge language availability", () => {
  it("offers all four languages in the picker regardless of deployment", () => {
    const { JUDGE_LANGUAGES } = loadWith("");
    expect(JUDGE_LANGUAGES.map((l) => l.id)).toEqual([
      "python",
      "javascript",
      "java",
      "cpp",
    ]);
  });

  it("runs every language locally, where python3/javac/g++ exist", () => {
    const { isLanguageRunnable } = loadWith("");
    for (const lang of ["python", "javascript", "java", "cpp"]) {
      expect(isLanguageRunnable(lang)).toBe(true);
    }
  });

  // Vercel's serverless runtime ships Node only; python3, javac and g++ are absent, so
  // offering them would produce "command not found" instead of a verdict.
  it("runs only javascript on the hosted deployment", () => {
    const { isLanguageRunnable } = loadWith("1");
    expect(isLanguageRunnable("javascript")).toBe(true);
    for (const lang of ["python", "java", "cpp"]) {
      expect(isLanguageRunnable(lang)).toBe(false);
    }
  });

  it("rejects unknown languages in both modes", () => {
    expect(loadWith("").isLanguageRunnable("ruby")).toBe(false);
    expect(loadWith("1").isLanguageRunnable("ruby")).toBe(false);
  });
});
