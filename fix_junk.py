import re

with open("src/lib/problems-data.ts", "r") as f:
    content = f.read()

# I want to find metadata block and then the trailing garbage up to starterCode
pattern = r'(metadata: \{.*?\},).*?starterCode:'

def repl(m):
    return m.group(1) + "\n    starterCode:"

new_content = re.sub(pattern, repl, content, flags=re.DOTALL)

with open("src/lib/problems-data.ts", "w") as f:
    f.write(new_content)

