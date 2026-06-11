import { PROBLEMS } from './src/lib/problems-data';
import { generateFullSolution } from './src/lib/solution-generator';

const total = PROBLEMS.length;
let solved = 0;
let missing = 0;

for (const p of PROBLEMS) {
  // Check if they already have adminSolutions, currently they don't because they are generated dynamically in the store
  if (p.adminSolutions) {
    solved++;
  } else {
    missing++;
  }
}

console.log(`Total Problems: ${total}`);
console.log(`Problems with Complete Solutions: ${solved}`);
console.log(`Problems Missing Solutions: ${missing}`);

