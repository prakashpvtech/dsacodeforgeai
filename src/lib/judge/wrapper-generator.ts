import { ProblemMetadata } from "@/types/problem";

export function generateWrapperCode(
  language: string,
  userCode: string,
  metadata: ProblemMetadata,
  inputs: any[]
): string {
  switch (language) {
    case "python":
      return generatePythonWrapper(userCode, metadata, inputs);
    case "java":
      return generateJavaWrapper(userCode, metadata, inputs);
    case "cpp":
      return generateCppWrapper(userCode, metadata, inputs);
    case "javascript":
      return generateJavascriptWrapper(userCode, metadata, inputs);
    default:
      throw new Error(`Unsupported language: ${language}`);
  }
}

function generatePythonWrapper(userCode: string, metadata: ProblemMetadata, inputs: any[]): string {
  // Pass inputs through json.loads in Python so we don't have to worry about syntax
  const parseLines = metadata.parameters.map((param, i) => {
    return `    arg_${i} = json.loads('''${JSON.stringify(inputs[i])}''')`;
  }).join("\n");

  const callArgs = metadata.parameters.map((_, i) => `arg_${i}`).join(", ");

  return `import json
import sys

# --- USER CODE ---
${userCode}
# -----------------

if __name__ == '__main__':
    sol = Solution()
    try:
${parseLines}
        
        # Execute the function and capture the returned value
        result = sol.${metadata.functionName}(${callArgs})
        
        # Serialize returned value or modified arg
        ${metadata.returnType === "void" ? 'print(json.dumps(arg_0))' : 'print(json.dumps(result))'}
    except Exception as e:
        print(json.dumps({"error": str(e)}))
`;
}

function generateJavaWrapper(userCode: string, metadata: ProblemMetadata, inputs: any[]): string {
  const parseLines = metadata.parameters.map((param, i) => {
    const raw = JSON.stringify(inputs[i]);
    const type = param.type.trim();
    if (type === "int") {
      return `        int arg_${i} = ${raw};`;
    } else if (type === "int[]") {
      // Very naive array parser for Java `new int[]{...}`
      // Assumes input format like "[1, 2, 3]"
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
          return `        int[] arg_${i} = new int[]{${parsed.join(", ")}};`;
      }
      return `        int[] arg_${i} = new int[0];`;
    } else if (type === "String") {
      return `        String arg_${i} = ${raw};`;
    } else if (type === "boolean") {
      return `        boolean arg_${i} = ${raw};`;
    } else if (type === "char[]") {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
            const chars = parsed.map((c: string) => `'${c}'`).join(", ");
            return `        char[] arg_${i} = new char[]{${chars}};`;
        }
        return `        char[] arg_${i} = new char[0];`;
    }
    return `        // Unsupported type ${type}`;
  }).join("\n");

  const callArgs = metadata.parameters.map((_, i) => `arg_${i}`).join(", ");

  return `import java.util.*;

// --- USER CODE ---
${userCode}
// -----------------

public class Main {
    public static void main(String[] args) {
        Solution sol = new Solution();
        try {
${parseLines}

            // Execute the function
            ${metadata.returnType === "void" ? `sol.${metadata.functionName}(${callArgs});\n            Object result = arg_0;` : `Object result = sol.${metadata.functionName}(${callArgs});`}
            
            // Serialize returned value correctly
            if (result instanceof int[]) {
                System.out.println(Arrays.toString((int[]) result));
            } else if (result instanceof char[]) {
                // Java's Arrays.toString for char[] outputs "[a, b, c]" which is good for us
                System.out.println(Arrays.toString((char[]) result));
            } else if (result instanceof String[]) {
                System.out.println(Arrays.toString((String[]) result));
            } else if (result instanceof Object[]) {
                System.out.println(Arrays.deepToString((Object[]) result));
            } else {
                System.out.println(String.valueOf(result));
            }
        } catch (Exception e) {
            System.out.println("{\\"error\\": \\"" + e.getMessage() + "\\"}");
        }
    }
}
`;
}

function generateCppWrapper(userCode: string, metadata: ProblemMetadata, inputs: any[]): string {
  const parseLines = metadata.parameters.map((param, i) => {
    const raw = JSON.stringify(inputs[i]);
    const type = param.type.trim();
    if (type === "int") {
      return `        int arg_${i} = ${raw};`;
    } else if (type.includes("vector<int>")) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
          return `        vector<int> arg_${i} = {${parsed.join(", ")}};`;
      }
      return `        vector<int> arg_${i};`;
    } else if (type === "string") {
      return `        string arg_${i} = ${raw};`;
    } else if (type.includes("vector<char>")) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
            const chars = parsed.map((c: string) => `'${c}'`).join(", ");
            return `        vector<char> arg_${i} = {${chars}};`;
        }
        return `        vector<char> arg_${i};`;
    } else if (type === "bool") {
      return `        bool arg_${i} = ${raw};`;
    }
    return `        // Unsupported type ${type}`;
  }).join("\n");

  const callArgs = metadata.parameters.map((_, i) => `arg_${i}`).join(", ");

  return `#include <iostream>
#include <vector>
#include <string>
#include <unordered_map>
using namespace std;

// --- USER CODE ---
${userCode}
// -----------------

// Helper to serialize vectors to JSON array string
template <typename T>
string serialize(const vector<T>& v) {
    string res = "[";
    for(size_t i = 0; i < v.size(); i++) {
        res += to_string(v[i]);
        if(i < v.size() - 1) res += ", ";
    }
    res += "]";
    return res;
}

string serialize(int v) { return to_string(v); }
string serialize(bool v) { return v ? "true" : "false"; }
string serialize(const string& v) { return "\\"" + v + "\\""; }

// Specialize for vector<char> since to_string(char) returns ascii integer
template <>
string serialize(const vector<char>& v) {
    string res = "[";
    for(size_t i = 0; i < v.size(); i++) {
        res += "\\"" + string(1, v[i]) + "\\"";
        if(i < v.size() - 1) res += ", ";
    }
    res += "]";
    return res;
}

int main() {
    Solution sol;
    try {
${parseLines}

        // Execute the function
        ${metadata.returnType === "void" ? `sol.${metadata.functionName}(${callArgs});\n        cout << serialize(arg_0) << endl;` : `auto result = sol.${metadata.functionName}(${callArgs});\n        cout << serialize(result) << endl;`}
    } catch (...) {
        cout << "{\\"error\\": \\"Runtime Error\\"}" << endl;
    }
    return 0;
}
`;
}

function generateJavascriptWrapper(userCode: string, metadata: ProblemMetadata, inputs: any[]): string {
  const parseLines = metadata.parameters.map((param, i) => {
    return `    const arg_${i} = ${JSON.stringify(inputs[i])};`;
  }).join("\n");

  const callArgs = metadata.parameters.map((_, i) => `arg_${i}`).join(", ");

  return `// --- USER CODE ---
${userCode}
// -----------------

try {
${parseLines}

    // Execute the function and capture the returned value
    const result = ${metadata.functionName}(${callArgs});
    
    // Serialize returned value or modified arg
    ${metadata.returnType === "void" ? 'console.log(JSON.stringify(arg_0));' : 'console.log(JSON.stringify(result));'}
} catch (e) {
    console.log(JSON.stringify({ error: e.message }));
}
`;
}
