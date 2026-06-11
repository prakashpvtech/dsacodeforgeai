const fs = require('fs');

const content = fs.readFileSync('src/lib/problems-data.ts', 'utf-8');

function extractSignature(lang, code) {
  let match;
  if (lang === 'python') {
    match = code.match(/def\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)(?:\s*->\s*([^:]+))?:/);
    if (match) {
      const name = match[1];
      const returnType = match[3] ? match[3].trim() : 'any';
      const paramStr = match[2].trim();
      const params = paramStr.split(',').map(p => {
        if(p.trim() === 'self') return null;
        const parts = p.trim().split(':');
        return { name: parts[0].trim(), type: parts[1] ? parts[1].trim() : 'any' };
      }).filter(p => p !== null);
      return { name, returnType, params };
    }
  } else if (lang === 'java') {
    match = code.match(/public\s+([a-zA-Z0-9_[\]<>]+)\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)/);
    if (match) {
      const name = match[2];
      const returnType = match[1];
      const paramStr = match[3].trim();
      const params = paramStr ? paramStr.split(',').map(p => {
        const parts = p.trim().split(/\s+/);
        return { type: parts[0], name: parts[1] };
      }) : [];
      return { name, returnType, params };
    }
  } else if (lang === 'cpp') {
    match = code.match(/([a-zA-Z0-9_<>:]+)\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)/);
    if (match) {
      const name = match[2];
      const returnType = match[1];
      const paramStr = match[3].trim();
      const params = paramStr ? paramStr.split(',').map(p => {
        const parts = p.trim().split(/\s+/);
        const pName = parts[parts.length - 1].replace(/[&]/g, '');
        const pType = parts.slice(0, parts.length - 1).join(' ');
        return { type: pType, name: pName };
      }) : [];
      return { name, returnType, params };
    }
  } else if (lang === 'javascript') {
    match = code.match(/function\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)/);
    if (match) {
      const name = match[1];
      const paramStr = match[2].trim();
      const params = paramStr ? paramStr.split(',').map(p => ({ name: p.trim(), type: 'any' })) : [];
      return { name, returnType: 'any', params };
    }
  }
  return { name: 'unknown', returnType: 'unknown', params: [] };
}

// Find all HANDCRAFTED_PROBLEMS entries.
// To do this simply, we'll execute the file or parse it with regex.
// Regex is safer for typescript:
let updatedContent = content;
const problemMatches = [...content.matchAll(/starterCode:\s*\{([^}]+)\}/g)];

let offset = 0;
for (const match of problemMatches) {
    const starterCodeBlock = match[1];
    
    // Extract languages
    const pyMatch = starterCodeBlock.match(/python:\s*`([^`]+)`/);
    const javaMatch = starterCodeBlock.match(/java:\s*`([^`]+)`/);
    const cppMatch = starterCodeBlock.match(/cpp:\s*`([^`]+)`/);
    const jsMatch = starterCodeBlock.match(/javascript:\s*`([^`]+)`/);
    
    if (pyMatch && javaMatch && cppMatch && jsMatch) {
        const sigs = {
            python: extractSignature('python', pyMatch[1]),
            java: extractSignature('java', javaMatch[1]),
            cpp: extractSignature('cpp', cppMatch[1]),
            javascript: extractSignature('javascript', jsMatch[1])
        };
        
        const sigStr = `signature: ${JSON.stringify(sigs, null, 6)},\n    starterCode: {${starterCodeBlock}}`;
        const toReplace = `starterCode: {${starterCodeBlock}}`;
        
        updatedContent = updatedContent.replace(toReplace, sigStr);
    }
}

fs.writeFileSync('src/lib/problems-data.ts', updatedContent);
console.log('Successfully patched signatures.');
