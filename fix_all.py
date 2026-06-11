import re

with open("src/lib/problems-data.ts", "r") as f:
    content = f.read()

# I will replace the entire metadata block with the correct one for the top 5 problems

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

def replace_meta(content, target_slug, meta_block):
    # Find from slug up to starterCode:
    pattern = r'(slug:\s*"' + target_slug + r'".*?constraints: \[.*?\]\s*,\s*)metadata: \{.*?\}(.*?)starterCode:'
    
    def repl(m):
        return m.group(1) + meta_block + "\n" + "    starterCode:"
    
    return re.sub(pattern, repl, content, flags=re.DOTALL)

content = replace_meta(content, "two-sum", two_sum_meta)
content = replace_meta(content, "reverse-string", reverse_string_meta)
content = replace_meta(content, "valid-parentheses", valid_parentheses_meta)
content = replace_meta(content, "merge-sorted-array", merge_sorted_array_meta)
content = replace_meta(content, "binary-search", binary_search_meta)

with open("src/lib/problems-data.ts", "w") as f:
    f.write(content)

