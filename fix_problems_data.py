import re
import os

with open("src/lib/problems-data.ts", "r") as f:
    content = f.read()

# I will replace each signature with its corresponding metadata block

two_sum_meta = """    metadata: {
      functionName: "twoSum",
      returnType: "int[]",
      parameters: [{ name: "nums", type: "int[]" }, { name: "target", type: "int" }],
      supportedLanguages: ["python", "java", "cpp", "javascript", "go"],
      expectedComplexity: { time: "O(n)", space: "O(n)" },
      outputType: "array",
      comparator: "unordered-array",
      version: 1,
      status: "Published"
    },"""

reverse_string_meta = """    metadata: {
      functionName: "reverseString",
      returnType: "void",
      parameters: [{ name: "s", type: "char[]" }],
      supportedLanguages: ["python", "java", "cpp", "javascript", "go"],
      expectedComplexity: { time: "O(n)", space: "O(1)" },
      outputType: "array",
      comparator: "array",
      version: 1,
      status: "Published"
    },"""

valid_parentheses_meta = """    metadata: {
      functionName: "isValid",
      returnType: "boolean",
      parameters: [{ name: "s", type: "String" }],
      supportedLanguages: ["python", "java", "cpp", "javascript", "go"],
      expectedComplexity: { time: "O(n)", space: "O(n)" },
      outputType: "boolean",
      comparator: "boolean",
      version: 1,
      status: "Published"
    },"""

merge_sorted_array_meta = """    metadata: {
      functionName: "merge",
      returnType: "void",
      parameters: [
        { name: "nums1", type: "int[]" }, 
        { name: "m", type: "int" },
        { name: "nums2", type: "int[]" }, 
        { name: "n", type: "int" }
      ],
      supportedLanguages: ["python", "java", "cpp", "javascript", "go"],
      expectedComplexity: { time: "O(m+n)", space: "O(1)" },
      outputType: "array",
      comparator: "array",
      version: 1,
      status: "Published"
    },"""

binary_search_meta = """    metadata: {
      functionName: "search",
      returnType: "int",
      parameters: [{ name: "nums", type: "int[]" }, { name: "target", type: "int" }],
      supportedLanguages: ["python", "java", "cpp", "javascript", "go"],
      expectedComplexity: { time: "O(log n)", space: "O(1)" },
      outputType: "integer",
      comparator: "integer",
      version: 1,
      status: "Published"
    },"""

# Helper to replace signature
def replace_sig(content, target_slug, meta_block):
    # Find the problem block
    pattern = r'(slug:\s*"' + target_slug + r'".*?)signature:\s*\{.*?\}(.*?constraints:)'
    def repl(m):
        return m.group(1) + meta_block + "\n" + m.group(2) + "constraints:"
    
    return re.sub(pattern, repl, content, flags=re.DOTALL)

content = replace_sig(content, "two-sum", two_sum_meta)
content = replace_sig(content, "reverse-string", reverse_string_meta)
content = replace_sig(content, "valid-parentheses", valid_parentheses_meta)
content = replace_sig(content, "merge-sorted-array", merge_sorted_array_meta)
content = replace_sig(content, "binary-search", binary_search_meta)

with open("src/lib/problems-data.ts", "w") as f:
    f.write(content)

