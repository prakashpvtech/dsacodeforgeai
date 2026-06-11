import fs from 'fs';

const filePath = './src/lib/problems-data.ts';
let content = fs.readFileSync(filePath, 'utf-8');

// Replace the generation of `solutionCode` inside problems-data.ts to use real code for all languages
content = content.replace(
  /let jsSolution = `return nums.reduce\(\(a, b\) => a \+ b, 0\);`;/,
  `let jsSolution = \`return nums.reduce((a, b) => a + b, 0);\`;
    let pySolution = \`return sum(nums)\`;
    let javaSolution = \`int sum = 0; for(int num : nums) sum += num; return sum;\`;
    let cppSolution = \`int sum = 0; for(int num : nums) sum += num; return sum;\`;`
);

content = content.replace(
  /jsSolution = `return s.split\(''\).reverse\(\).join\(''\);`;/,
  `jsSolution = \`return s.split('').reverse().join('');\`;
      pySolution = \`return s[::-1]\`;
      javaSolution = \`return new StringBuilder(s).reverse().toString();\`;
      cppSolution = \`string res = s; reverse(res.begin(), res.end()); return res;\`;`
);

content = content.replace(
  /jsSolution = `return n \* n;`;/,
  `jsSolution = \`return n * n;\`;
      pySolution = \`return n * n\`;
      javaSolution = \`return n * n;\`;
      cppSolution = \`return n * n;\`;`
);

content = content.replace(
  /jsSolution = `return nums.indexOf\(target\);`;/,
  `jsSolution = \`return nums.indexOf(target);\`;
      pySolution = \`try:\\n            return nums.index(target)\\n        except ValueError:\\n            return -1\`;
      javaSolution = \`for(int i=0; i<nums.length; i++) if(nums[i]==target) return i; return -1;\`;
      cppSolution = \`for(int i=0; i<nums.size(); i++) if(nums[i]==target) return i; return -1;\`;`
);

content = content.replace(
  /jsSolution = `return nums.sort\(\(a, b\) => a - b\);`;/,
  `jsSolution = \`return nums.sort((a, b) => a - b);\`;
      pySolution = \`return sorted(nums)\`;
      javaSolution = \`java.util.Arrays.sort(nums); return nums;\`;
      cppSolution = \`sort(nums.begin(), nums.end()); return nums;\`;`
);

content = content.replace(
  /jsSolution = `return s.length % 2 === 0;`;/,
  `jsSolution = \`return s.length % 2 === 0;\`;
      pySolution = \`return len(s) % 2 == 0\`;
      javaSolution = \`return s.length() % 2 == 0;\`;
      cppSolution = \`return s.length() % 2 == 0;\`;`
);

content = content.replace(
  /const solutionCode = {\s*python: `class Solution:\\n    def \$\{funcName\}\(self, \$\{pyArgs\}\) -> \$\{pyReturn\}:\\n        # Solution code\\n        return None`,\s*javascript: `function \$\{funcName\}\(\$\{args\}\) \{\\n    \$\{jsSolution\}\\n\}`,\s*java: `class Solution \{\\n    public \$\{javaReturn\} \$\{funcName\}\(\$\{javaArgs\}\) \{\\n        return null;\\n    \}`,\s*cpp: `class Solution \{\\npublic:\\n    \$\{cppReturn\} \$\{funcName\}\(\$\{cppArgs\}\) \{\\n        return \{\};\\n    \}\\n\};`\s*};/,
  `const solutionCode = {
      python: \`class Solution:\\n    def \${funcName}(self, \${pyArgs}) -> \${pyReturn}:\\n        \${pySolution}\`,
      javascript: \`function \${funcName}(\${args}) {\\n    \${jsSolution}\\n}\`,
      java: \`class Solution {\\n    public \${javaReturn} \${funcName}(\${javaArgs}) {\\n        \${javaSolution}\\n    }\\n}\`,
      cpp: \`#include <vector>\\n#include <string>\\n#include <algorithm>\\nusing namespace std;\\n\\nclass Solution {\\npublic:\\n    \${cppReturn} \${funcName}(\${cppArgs}) {\\n        \${cppSolution}\\n    }\\n};\`
    };`
);

fs.writeFileSync(filePath, content);
console.log('Done fixing problems-data.ts');
