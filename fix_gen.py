import re

with open("src/lib/problems-data.ts", "r") as f:
    content = f.read()

# I want to find the return block in generateProblems
# The block looks like:
# return {
#   id,
#   title,
#   slug,
#   description,
# ...
#   signature: { ... }
#   starterCode: { ... }

def replace_signature_in_gen(content):
    # Regex to find signature: { ... } inside generateProblems
    # Because there are multiple blocks in generateProblems (if category === ...), I'll just replace all of them.
    pattern = r'signature:\s*\{\s*python:\s*\{\s*name:\s*funcName.*?javascript:\s*\{\s*name:\s*funcName.*?\}'
    
    metadata_block = """metadata: {
      functionName: funcName,
      returnType: javaReturn,
      parameters: [{ name: "args", type: "any" }],
      supportedLanguages: ["python", "java", "cpp", "javascript", "go"],
      expectedComplexity: { time: "O(n)", space: "O(1)" },
      outputType: "any",
      comparator: "exact",
      version: 1,
      status: "Published"
    }"""
    
    return re.sub(pattern, metadata_block, content, flags=re.DOTALL)

content = replace_signature_in_gen(content)

with open("src/lib/problems-data.ts", "w") as f:
    f.write(content)

