/**
 * execution-engine.ts
 * Generates LeetCode-style wrapper code for various languages to capture
 * function returns rather than relying on stdout.
 */

export function generatePythonWrapper(userCode: string, funcName: string, inputs: any[]): string {
  const args = inputs.map(i => JSON.stringify(i)).join(", ");
  return `import json
import sys

# --- USER CODE ---
${userCode}
# -----------------

if __name__ == '__main__':
    sol = Solution()
    try:
        # Execute the function and capture the returned value
        result = sol.${funcName}(${args})
        
        # Serialize returned value
        print(json.dumps(result))
    except Exception as e:
        print(json.dumps({"error": str(e)}))
`;
}

export function generateJavaWrapper(userCode: string, funcName: string, inputs: any[]): string {
  const formatJavaArg = (arg: any) => {
    if (Array.isArray(arg)) {
      if (typeof arg[0] === 'number') {
        return `new int[]{${arg.join(", ")}}`;
      }
      return `new String[]{${arg.map(a => `"${a}"`).join(", ")}}`;
    }
    if (typeof arg === 'string') return `"${arg}"`;
    return arg;
  };
  
  const args = inputs.map(formatJavaArg).join(", ");
  
  return `import java.util.*;

// --- USER CODE ---
${userCode}
// -----------------

public class Main {
    public static void main(String[] args) {
        Solution sol = new Solution();
        try {
            // Execute the function and capture the returned value
            Object result = sol.${funcName}(${args});
            
            // Serialize returned value correctly (fixing the array memory hash bug)
            if (result instanceof int[]) {
                System.out.println(Arrays.toString((int[]) result));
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

export function generateCppWrapper(userCode: string, funcName: string, inputs: any[]): string {
  const formatCppArg = (arg: any) => {
    if (Array.isArray(arg)) {
      if (typeof arg[0] === 'number') {
        return `vector<int>{${arg.join(", ")}}`;
      }
      return `vector<string>{${arg.map(a => `"${a}"`).join(", ")}}`;
    }
    if (typeof arg === 'string') return `"${arg}"`;
    return arg;
  };
  
  const args = inputs.map(formatCppArg).join(", ");
  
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
string serialize(const string& v) { return "\\"" + v + "\\""; }

int main() {
    Solution sol;
    try {
        // Execute the function and capture the returned value
        auto result = sol.${funcName}(${args});
        
        // Serialize returned value
        cout << serialize(result) << endl;
    } catch (...) {
        cout << "{\\"error\\": \\"Runtime Error\\"}" << endl;
    }
    return 0;
}
`;
}

export function generateJavascriptWrapper(userCode: string, funcName: string, inputs: any[]): string {
  const args = inputs.map(i => JSON.stringify(i)).join(", ");
  return `// --- USER CODE ---
${userCode}
// -----------------

try {
    // Execute the function and capture the returned value
    const result = ${funcName}(${args});
    
    // Serialize returned value
    console.log(JSON.stringify(result));
} catch (e) {
    console.log(JSON.stringify({ error: e.message }));
}
`;
}

export function generateWrapperCode(language: string, userCode: string, funcName: string, inputs: any[]): string {
  switch (language) {
    case "python": return generatePythonWrapper(userCode, funcName, inputs);
    case "java": return generateJavaWrapper(userCode, funcName, inputs);
    case "cpp": return generateCppWrapper(userCode, funcName, inputs);
    case "javascript": return generateJavascriptWrapper(userCode, funcName, inputs);
    default: return generateJavascriptWrapper(userCode, funcName, inputs);
  }
}
