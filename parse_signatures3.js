const fs = require('fs');

let content = fs.readFileSync('src/lib/problems-data.ts', 'utf-8');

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

// Split into blocks by "id:"
const blocks = content.split('id: "');
let newContent = blocks[0];

for (let i = 1; i < blocks.length; i++) {
  const block = blocks[i];
  // check if it's a HANDCRAFTED_PROBLEM block (has title)
  if (!block.includes('title: "') || !block.includes('starterCode: {')) {
    newContent += 'id: "' + block;
    continue;
  }
  
  if (block.includes('signature: {')) {
    newContent += 'id: "' + block;
    continue; // already has signature
  }

  // extract starterCode segment
  const starterCodeMatch = block.match(/starterCode:\s*\{\s*python:\s*`([^`]+)`,\s*javascript:\s*`([^`]+)`,\s*java:\s*`([^`]+)`,\s*cpp:\s*`([^`]+)`\s*\}/);
  
  if (starterCodeMatch) {
    const sigs = {
      python: extractSignature('python', starterCodeMatch[1]),
      javascript: extractSignature('javascript', starterCodeMatch[2]),
      java: extractSignature('java', starterCodeMatch[3]),
      cpp: extractSignature('cpp', starterCodeMatch[4])
    };
    
    const sigStr = `signature: ${JSON.stringify(sigs, null, 6)},\n    starterCode:`;
    newContent += 'id: "' + block.replace('starterCode:', sigStr);
  } else {
    // fallback
    newContent += 'id: "' + block;
  }
}

fs.writeFileSync('src/lib/problems-data.ts', newContent);
console.log('Done 3');
