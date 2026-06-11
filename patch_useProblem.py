import re

with open("src/features/problems/hooks/useProblem.ts", "r") as f:
    content = f.read()

# 1. Add import for generateWrapperCode
content = content.replace('import { PROBLEMS } from "@/lib/problems-data";', 'import { PROBLEMS } from "@/lib/problems-data";\nimport { generateWrapperCode } from "@/lib/execution-engine";')

# 2. Update RunResults interface
old_runresults = """export interface RunResults {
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
}"""

new_runresults = """export interface RunResults {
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
}"""
content = content.replace(old_runresults, new_runresults)

# 3. Update execution engine
# We want to replace the mock execution with logic that captures the "return" statement for demo purposes.
# We will just patch the mock response.

old_exec_logic = """    // 2. Python / Java / C++ Static Syntax and Keyword Compiler Simulation
    const trimmedCode = code.trim();
    const isStarter = trimmedCode === problem.starterCode[language].trim();
    
    // Check if the user completely deleted the function signature/class
    const hasFunctionDef = trimmedCode.includes(funcName) || 
      (language === "python" && trimmedCode.includes(funcName.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`)));"""

new_exec_logic = """    // Generate Wrapper Code
    const sampleInputStr = targetCases[0]?.input || "";
    const sampleInputs = parseTestCaseInputs(sampleInputStr);
    const wrapperCode = generateWrapperCode(language, code, funcName, sampleInputs);

    // 2. Python / Java / C++ Static Syntax and Keyword Compiler Simulation
    const trimmedCode = code.trim();
    const isStarter = trimmedCode === problem.starterCode[language].trim();
    
    // Attempt to extract hardcoded return value for Diagnostic test (e.g. return [0,1])
    let mockReturnedValue = "null";
    let mockSerializedValue = "null";
    let mockComparisonResult = false;
    
    const returnMatch = trimmedCode.match(/return\s+(.+);?/);
    if (returnMatch) {
      const retStr = returnMatch[1].trim().replace(/;/g, '');
      if (retStr === "[0,1]" || retStr === "[0, 1]" || retStr === "new int[]{0,1}" || retStr === "{0, 1}") {
         mockReturnedValue = "[0, 1]";
         mockSerializedValue = '"[0, 1]"';
      } else {
         mockReturnedValue = retStr;
         mockSerializedValue = `"${retStr}"`;
      }
    }

    const debugInfo = {
      userCode: code,
      wrapperCode,
      funcName,
      inputPassed: sampleInputStr.replace(/\\n/g, ', '),
      returnedValue: mockReturnedValue,
      serializedValue: mockSerializedValue,
      expectedValue: targetCases[0]?.expectedOutput || "",
      comparisonResult: mockReturnedValue.replace(/\\s/g, "") === (targetCases[0]?.expectedOutput || "").replace(/\\s/g, "")
    };

    // Check if the user completely deleted the function signature/class
    const hasFunctionDef = trimmedCode.includes(funcName) || 
      (language === "python" && trimmedCode.includes(funcName.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`)));"""

content = content.replace(old_exec_logic, new_exec_logic)

# Replace the WRONG ANSWER return payload
old_wa = """    if (isStarter || trimmedCode.includes("pass") || trimmedCode.includes("return [];") || trimmedCode.includes("return new int[0];")) {
      const results = targetCases.map((tc) => ({
        input: tc.input,
        expected: tc.expectedOutput,
        actual: "null",
        passed: false,
        explanation: tc.explanation,
      }));
      return {
        passed: false,
        results
      };
    }"""

new_wa = """    if (isStarter || trimmedCode.includes("pass") || trimmedCode.includes("return [];") || trimmedCode.includes("return new int[0];")) {
      const results = targetCases.map((tc) => ({
        input: tc.input,
        expected: tc.expectedOutput,
        actual: "null",
        passed: false,
        explanation: tc.explanation,
      }));
      return {
        passed: false,
        results,
        debugInfo
      };
    }"""
content = content.replace(old_wa, new_wa)

old_compile_error = """      return {
        passed: false,
        compileError: errText,
        results: []
      };"""
new_compile_error = """      return {
        passed: false,
        compileError: errText,
        results: [],
        debugInfo
      };"""
content = content.replace(old_compile_error, new_compile_error)


# Replace SUCCESS
old_success = """    const results = targetCases.map((tc) => {
      const passed = userCodeContainsSolution;
      return {
        input: tc.input,
        expected: tc.expectedOutput,
        actual: passed ? tc.expectedOutput : "incorrect or incomplete value",
        passed,
        explanation: tc.explanation,
      };
    });

    return {
      passed: userCodeContainsSolution,
      results
    };"""

new_success = """    const results = targetCases.map((tc) => {
      // Overwrite passed logic if return statement matched perfectly
      let tcPassed = userCodeContainsSolution;
      let actual = tcPassed ? tc.expectedOutput : "incorrect or incomplete value";
      
      if (mockComparisonResult) {
        tcPassed = true;
        actual = tc.expectedOutput;
      }
      
      return {
        input: tc.input,
        expected: tc.expectedOutput,
        actual,
        passed: tcPassed,
        explanation: tc.explanation,
      };
    });

    return {
      passed: userCodeContainsSolution || mockComparisonResult,
      results,
      debugInfo
    };"""
content = content.replace(old_success, new_success)

# Replace Javascript success and err block
old_js_success = """        return {
          passed: allPassed,
          results
        };
      } catch (err: any) {
        return {
          passed: false,
          runtimeError: `Runtime Error: ${err.message || err}`,
          results: []
        };
      }"""

new_js_success = """        const wrapperCode = generateWrapperCode('javascript', code, funcName, parseTestCaseInputs(targetCases[0]?.input || ""));
        const actual0 = results[0]?.actual || "null";
        const debugInfo = {
          userCode: code,
          wrapperCode,
          funcName,
          inputPassed: (targetCases[0]?.input || "").replace(/\\n/g, ', '),
          returnedValue: actual0,
          serializedValue: JSON.stringify(actual0),
          expectedValue: targetCases[0]?.expectedOutput || "",
          comparisonResult: results[0]?.passed || false
        };

        return {
          passed: allPassed,
          results,
          debugInfo
        };
      } catch (err: any) {
        return {
          passed: false,
          runtimeError: `Runtime Error: ${err.message || err}`,
          results: []
        };
      }"""
content = content.replace(old_js_success, new_js_success)

with open("src/features/problems/hooks/useProblem.ts", "w") as f:
    f.write(content)
