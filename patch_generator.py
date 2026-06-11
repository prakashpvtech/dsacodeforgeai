import re

with open("src/lib/solution-generator.ts", "r") as f:
    content = f.read()

# Replace camelCaseName fallback with signature name
content = re.sub(
    r'const camelCaseName = .*?;',
    r'const camelCaseName = problem.signature?.python?.name || problem.slug.split("-").map((w, i) => i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)).join("");',
    content
)

with open("src/lib/solution-generator.ts", "w") as f:
    f.write(content)

