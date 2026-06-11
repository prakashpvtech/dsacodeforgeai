with open("src/app/(platform)/admin/problems/page.tsx", "r") as f:
    content = f.read()

old_prob = """      constraints: [],
      hints: [],
      testCases: [],
      isPublished: !isDraft,"""

new_prob = """      constraints: [],
      hints: [],
      testCases: [],
      signature: {
        python: { name: "solution", returnType: "any", params: [] },
        javascript: { name: "solution", returnType: "any", params: [] },
        java: { name: "solution", returnType: "any", params: [] },
        cpp: { name: "solution", returnType: "any", params: [] }
      },
      isPublished: !isDraft,"""

content = content.replace(old_prob, new_prob)

with open("src/app/(platform)/admin/problems/page.tsx", "w") as f:
    f.write(content)
