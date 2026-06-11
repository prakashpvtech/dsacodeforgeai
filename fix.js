const fs = require('fs');

let content = fs.readFileSync('src/lib/problems-data.ts', 'utf-8');

// 1. Remove "go" from supportedLanguages
content = content.replace(/"go"/g, '').replace(/, ]/g, ']').replace(/, \]/g, ']');
content = content.replace(/"python", "java", "cpp", "javascript", /g, '"python", "java", "cpp", "javascript"');

// 2. Fix variable shadowing
const shadowBlock = `    let pySolution = "";
    let jsSolution = "";
    let javaSolution = "";
    let cppSolution = "";
    
    const t = title.toLowerCase();`;

// Replace all occurrences of shadowBlock EXCEPT the first one (which is valid and declared at the top of the function)
// Actually, in the original file, it is declared at line 402, and then re-declared multiple times after.
let count = 0;
content = content.split(shadowBlock).map((part, i, arr) => {
    if (i === 0) return part;
    if (i === 1) return shadowBlock + part; // First occurrence is kept
    return part; // Subsequent occurrences are removed (replaced with empty string)
}).join('');

// 3. Add metadata to generated problems
// Find: constraints,\n      starterCode,
// Replace with constraints, metadata: {...}, starterCode,
const metadataBlock = `      metadata: {
        functionName: funcName,
        returnType: javaReturn,
        parameters: [{ name: args, type: pyReturn }],
        supportedLanguages: ["python", "java", "cpp", "javascript"],
        expectedComplexity: { time: "O(n)", space: "O(1)" },
        outputType: "string",
        comparator: "exact",
        version: 1,
        status: "Published"
      },
      starterCode,`;

content = content.replace(/      constraints,\n      starterCode,/g, `      constraints,\n${metadataBlock}`);

fs.writeFileSync('src/lib/problems-data.ts', content, 'utf-8');
console.log('Fixed problems-data.ts');
