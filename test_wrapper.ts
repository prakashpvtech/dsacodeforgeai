import { generateWrapperCode } from "./src/lib/judge/wrapper-generator";
const metadata = {
  functionName: "twoSum",
  returnType: "int[]",
  parameters: [{ name: "nums", type: "int[]" }, { name: "target", type: "int" }],
  supportedLanguages: ["java", "cpp"],
  expectedComplexity: { time: "O(n)", space: "O(n)" },
  outputType: "array",
  comparator: "unordered-array" as const,
  version: 1,
  status: "Published" as const
};
console.log(generateWrapperCode("java", "class Solution {}", metadata, ["[1]", 1]));
console.log("----");
console.log(generateWrapperCode("cpp", "class Solution {};", metadata, ["[1]", 1]));
