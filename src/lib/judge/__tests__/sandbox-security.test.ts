import { securityChecks } from "../sandbox";

const patternFor = (lang: string) => {
  const check = securityChecks.find((c) => c.lang === lang);
  if (!check) throw new Error(`no security check for ${lang}`);
  return check.pattern;
};

describe("judge security denylist", () => {
  it("has a compiled pattern for every supported language", () => {
    expect(securityChecks.map((c) => c.lang).sort()).toEqual([
      "cpp",
      "java",
      "javascript",
      "python",
    ]);
  });

  // These patterns were previously built with new RegExp() and quadruple-escaped
  // backslashes, which threw "Unterminated group" on every submission. Once that was
  // fixed, over-escaped \\s would have matched nothing and let everything through.
  it.each([
    ["python", "import os", true],
    ["python", "import subprocess", true],
    ["python", "from pathlib import Path", true],
    ["python", "__import__('os')", true],
    ["python", "eval(user_input)", true],
    ["python", "class Solution:\n    def twoSum(self, nums, target):\n        return []", false],
    ["javascript", "require('child_process')", true],
    ["javascript", "import cp from 'child_process'", true],
    ["javascript", "eval(userInput)", true],
    ["javascript", "const out = nums.map((x) => x + 1);", false],
    ["java", "java.lang.Runtime.getRuntime().exec(cmd)", true],
    ["java", "new ProcessBuilder(cmd)", true],
    ["java", "System.exit(0)", true],
    ["java", "class Main { int[] twoSum(int[] n, int t) { return n; } }", false],
    ["cpp", "#include <unistd.h>", true],
    ["cpp", "system(\"ls\")", true],
    ["cpp", "fork()", true],
    ["cpp", "#include <vector>\nint main() { return 0; }", false],
  ])("%s: %j is blocked=%s", (lang, code, blocked) => {
    expect(patternFor(lang as string).test(code as string)).toBe(blocked);
  });

  // Why executeInSandbox scans userCode and never wrapperCode: the generated Python
  // harness opens with "import json / import sys", which the python denylist matches. Scan
  // the wrapper and every Python submission is rejected as malicious. Keep this test as the
  // tripwire — if it ever stops matching, the reason for the userCode parameter is gone.
  it("matches the generated python harness preamble, so only user code may be scanned", () => {
    expect(patternFor("python").test("import json\nimport sys\n")).toBe(true);
  });
});
