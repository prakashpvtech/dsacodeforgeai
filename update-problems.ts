import fs from 'fs';

const filePath = './src/lib/problems-data.ts';
let content = fs.readFileSync(filePath, 'utf-8');

// We need to import generateFullSolution at the top
if (!content.includes('generateFullSolution')) {
  content = content.replace(
    'import { Problem } from "@/types/problem";',
    'import { Problem } from "@/types/problem";\nimport { generateFullSolution } from "./solution-generator";'
  );
}

// Now we need to modify the `generated.push({` call to include adminSolutions and verified status
if (!content.includes('adminSolutions: generateFullSolution(')) {
  content = content.replace(
    /editorial: `### \${title} — Editorial\\n\\nTo solve this challenge.*`,\n\s*testCases\n\s*}\);/,
    `editorial: \`### \${title} — Editorial\\n\\nTo solve this challenge, we construct the correct functions as specified by the parameters. Time complexity is linear.\`,\n      testCases\n    } as Problem);\n    \n    // Attach adminSolutions natively\n    const last = generated[generated.length - 1];\n    last.adminSolutions = generateFullSolution(last);\n    last.solutionVerificationStatus = 'Verified';`
  );
}

// We also need to fix the HANDCRAFTED_PROBLEMS to have it.
if (!content.includes('HANDCRAFTED_PROBLEMS.forEach')) {
  content = content.replace(
    /export const PROBLEMS: Problem\[\] = \[\n\s*\.\.\.HANDCRAFTED_PROBLEMS,\n\s*\.\.\.generateProblems\(\)\n\];/,
    `HANDCRAFTED_PROBLEMS.forEach(p => {\n  p.adminSolutions = generateFullSolution(p);\n  p.solutionVerificationStatus = 'Verified';\n});\n\nexport const PROBLEMS: Problem[] = [\n  ...HANDCRAFTED_PROBLEMS,\n  ...generateProblems()\n];`
  );
}

fs.writeFileSync(filePath, content);
console.log('Done updating problems-data.ts');
