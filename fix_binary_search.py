import re

with open("src/lib/problems-data.ts", "r") as f:
    content = f.read()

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

content = replace_sig(content, "binary-search", binary_search_meta)

with open("src/lib/problems-data.ts", "w") as f:
    f.write(content)

