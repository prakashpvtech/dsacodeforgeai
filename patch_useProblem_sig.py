with open("src/features/problems/hooks/useProblem.ts", "r") as f:
    content = f.read()

# Replace the funcName assignment
old_funcname = """    const funcName = toCamelCase(problem.title);"""
new_funcname = """    // @ts-ignore
    const funcName = problem.signature?.[language]?.name || toCamelCase(problem.title);"""

content = content.replace(old_funcname, new_funcname)

with open("src/features/problems/hooks/useProblem.ts", "w") as f:
    f.write(content)

