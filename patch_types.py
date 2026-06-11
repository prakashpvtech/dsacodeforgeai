with open("src/types/problem.ts", "r") as f:
    content = f.read()

# Add ProblemSignature interface
sig_code = """export interface ProblemSignature {
  name: string;
  params: { name: string; type: string }[];
  returnType: string;
}

export interface TestCase {"""

content = content.replace("export interface TestCase {", sig_code)

# Add signature to Problem interface
old_prob = """  solutionCode: {
    python: string;
    javascript: string;
    java: string;
    cpp: string;
  };
  constraints: string[];"""

new_prob = """  solutionCode: {
    python: string;
    javascript: string;
    java: string;
    cpp: string;
  };
  signature: {
    python: ProblemSignature;
    javascript: ProblemSignature;
    java: ProblemSignature;
    cpp: ProblemSignature;
  };
  constraints: string[];"""

content = content.replace(old_prob, new_prob)

with open("src/types/problem.ts", "w") as f:
    f.write(content)
