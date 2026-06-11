import { AlgorithmId, VisualizerStep } from "./types";

/**
 * Parses and cleans input arrays or numbers.
 */
export function parseInput(category: string, inputStr: string): any {
  try {
    if (category === "sorting" || category === "searching" || category === "twopointer") {
      // Expect array of numbers: e.g. "45, 12, 85, 32"
      const arr = inputStr.split(",").map(x => parseInt(x.trim(), 10)).filter(x => !isNaN(x));
      return arr.length > 0 ? arr : [45, 12, 85, 32, 64, 23, 75, 50];
    }
    if (category === "linkedlist" || category === "stacksqueues") {
      const arr = inputStr.split(",").map(x => parseInt(x.trim(), 10)).filter(x => !isNaN(x));
      return arr.length > 0 ? arr : [10, 20, 30, 40];
    }
    if (category === "recursion" || category === "dp") {
      const num = parseInt(inputStr, 10);
      return !isNaN(num) && num > 0 ? num : 5;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Main history generation dispatch hub
 */
export function generateHistory(algoId: AlgorithmId, inputVal: string, targetVal?: string): VisualizerStep[] {
  const cleanInput = parseInput(getCategory(algoId), inputVal);

  switch (algoId) {
    // --- SORTING ---
    case "bubble": return bubbleSortGen(cleanInput);
    case "insertion": return insertionSortGen(cleanInput);
    case "merge": return mergeSortGen(cleanInput);
    case "quick": return quickSortGen(cleanInput);
    case "heap": return heapSortGen(cleanInput);
    case "counting": return countingSortGen(cleanInput);
    case "radix": return radixSortGen(cleanInput);
    case "bucket": return bucketSortGen(cleanInput);

    // --- SEARCHING ---
    case "linear": return linearSearchGen(cleanInput, parseInt(targetVal || "32", 10));
    case "binary": return binarySearchGen(cleanInput, parseInt(targetVal || "32", 10));
    case "jump": return jumpSearchGen(cleanInput, parseInt(targetVal || "32", 10));

    // --- LINKED LISTS ---
    case "singly": return singlyListGen(cleanInput);
    case "doubly": return doublyListGen(cleanInput);
    case "circular": return circularListGen(cleanInput);

    // --- STACKS & QUEUES ---
    case "stack": return stackGen(cleanInput);
    case "queue": return queueGen(cleanInput);

    // --- TREES ---
    case "binarytree": return binaryTreeGen();
    case "bst": return bstGen();
    case "avl": return avlGen();
    case "trie": return trieGen();
    case "segmenttree": return segmentTreeGen();

    // --- GRAPHS ---
    case "bfs": return bfsGen();
    case "dfs": return dfsGen();
    case "dijkstra": return dijkstraGen();
    case "prim": return primGen();
    case "kruskal": return kruskalGen();
    case "topological": return topoSortGen();

    // --- RECURSION ---
    case "factorial": return factorialGen(cleanInput || 5);
    case "fibonacci_rec": return fibonacciRecGen(cleanInput || 4);
    case "hanoi": return hanoiGen(cleanInput || 3);
    case "nqueens": return nqueensGen(cleanInput || 4);

    // --- DP ---
    case "knapsack": return knapsackGen();
    case "coinchange": return coinChangeGen();
    case "lcs": return lcsGen();
    case "fibonacci_dp": return fibonacciDpGen(cleanInput || 6);

    // --- TWO POINTER ---
    case "twosum": return twoSumGen(cleanInput, parseInt(targetVal || "96", 10));
    case "slidingwindow": return slidingWindowGen(cleanInput, 3);

    default:
      return [];
  }
}

function getCategory(algoId: AlgorithmId): string {
  if (["bubble", "insertion", "merge", "quick", "heap", "counting", "radix", "bucket"].includes(algoId)) return "sorting";
  if (["linear", "binary", "jump"].includes(algoId)) return "searching";
  if (["singly", "doubly", "circular"].includes(algoId)) return "linkedlist";
  if (["stack", "queue"].includes(algoId)) return "stacksqueues";
  if (["binarytree", "bst", "avl", "trie", "segmenttree"].includes(algoId)) return "trees";
  if (["bfs", "dfs", "dijkstra", "prim", "kruskal", "topological"].includes(algoId)) return "graphs";
  if (["factorial", "fibonacci_rec", "hanoi", "nqueens"].includes(algoId)) return "recursion";
  if (["knapsack", "coinchange", "lcs", "fibonacci_dp"].includes(algoId)) return "dp";
  return "twopointer";
}

// ==========================================
// 1. SORTING ALGORITHMS
// ==========================================

function bubbleSortGen(startArr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const arr = [...startArr];
  const n = arr.length;

  steps.push({ data: [...arr], highlights: { indices: [] }, line: 1, explanation: "Initialized array for Bubble Sort." });

  for (let i = 0; i < n - 1; i++) {
    steps.push({ data: [...arr], highlights: { sorted: [...Array(i).keys()].map(x => n - 1 - x) }, line: 2, explanation: `Outer loop iteration i = ${i}.` });
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({ data: [...arr], highlights: { indices: [j, j + 1], sorted: [...Array(i).keys()].map(x => n - 1 - x) }, line: 3, explanation: `Compare arr[${j}] (${arr[j]}) and arr[${j + 1}] (${arr[j + 1]}).` });
      if (arr[j] > arr[j + 1]) {
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        steps.push({ data: [...arr], highlights: { indices: [j, j + 1], sorted: [...Array(i).keys()].map(x => n - 1 - x) }, line: 4, explanation: `Swapped ${arr[j + 1]} and ${arr[j]} since arr[j] > arr[j + 1].` });
      }
    }
  }
  steps.push({ data: [...arr], highlights: { sorted: [...Array(n).keys()] }, line: 6, explanation: "Array is fully sorted!" });
  return steps;
}

function insertionSortGen(startArr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const arr = [...startArr];
  const n = arr.length;

  steps.push({ data: [...arr], highlights: { indices: [] }, line: 1, explanation: "Initialized array for Insertion Sort." });

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    steps.push({ data: [...arr], highlights: { indices: [i], sorted: [...Array(i).keys()] }, line: 2, explanation: `Select element key = arr[${i}] (${key}).` });
    let j = i - 1;
    
    steps.push({ data: [...arr], highlights: { indices: [i, j], sorted: [...Array(i).keys()] }, line: 4, explanation: `Initialize pointer j = ${j}.` });
    while (j >= 0 && arr[j] > key) {
      steps.push({ data: [...arr], highlights: { indices: [j, j + 1], sorted: [...Array(i).keys()] }, line: 5, explanation: `Since arr[${j}] (${arr[j]}) > key (${key}), shift arr[${j}] right.` });
      arr[j + 1] = arr[j];
      j = j - 1;
      steps.push({ data: [...arr], highlights: { indices: [j + 1], sorted: [...Array(i).keys()] }, line: 6, explanation: `Shifted element. Decrement j to ${j}.` });
    }
    arr[j + 1] = key;
    steps.push({ data: [...arr], highlights: { indices: [j + 1], sorted: [...Array(i + 1).keys()] }, line: 8, explanation: `Insert key (${key}) at arr[${j + 1}].` });
  }

  steps.push({ data: [...arr], highlights: { sorted: [...Array(n).keys()] }, line: 8, explanation: "Array is sorted!" });
  return steps;
}

function mergeSortGen(startArr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const arr = [...startArr];

  function mergeSort(l: number, r: number) {
    steps.push({ data: [...arr], highlights: { indices: [l, r] }, line: 1, explanation: `MergeSort range [${l}, ${r}]` });
    if (l < r) {
      const mid = Math.floor(l + (r - l) / 2);
      steps.push({ data: [...arr], highlights: { indices: [l, mid, r] }, line: 3, explanation: `Divide range at midpoint index = ${mid}.` });
      mergeSort(l, mid);
      mergeSort(mid + 1, r);
      merge(l, mid, r);
    }
  }

  function merge(l: number, mid: number, r: number) {
    steps.push({ data: [...arr], highlights: { indices: [l, mid, r] }, line: 6, explanation: `Merge sorted halves [${l}, ${mid}] and [${mid + 1}, ${r}].` });
    const n1 = mid - l + 1;
    const n2 = r - mid;
    const L = arr.slice(l, mid + 1);
    const R = arr.slice(mid + 1, r + 1);
    
    let i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
      steps.push({ data: [...arr], highlights: { indices: [l + i, mid + 1 + j] }, line: 6, explanation: `Compare left element ${L[i]} with right element ${R[j]}.` });
      if (L[i] <= R[j]) {
        arr[k] = L[i];
        i++;
      } else {
        arr[k] = R[j];
        j++;
      }
      k++;
      steps.push({ data: [...arr], highlights: { indices: [k - 1] }, line: 6, explanation: `Placed smaller element in array.` });
    }

    while (i < n1) {
      arr[k] = L[i];
      i++;
      k++;
      steps.push({ data: [...arr], highlights: { indices: [k - 1] }, line: 6, explanation: `Copy remaining left element ${L[i - 1]}.` });
    }
    while (j < n2) {
      arr[k] = R[j];
      j++;
      k++;
      steps.push({ data: [...arr], highlights: { indices: [k - 1] }, line: 6, explanation: `Copy remaining right element ${R[j - 1]}.` });
    }
  }

  mergeSort(0, arr.length - 1);
  steps.push({ data: [...arr], highlights: { sorted: [...Array(arr.length).keys()] }, line: 6, explanation: "Merge Sort completed!" });
  return steps;
}

function quickSortGen(startArr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const arr = [...startArr];

  function quickSort(low: number, high: number) {
    if (low < high) {
      steps.push({ data: [...arr], highlights: { indices: [low, high] }, line: 2, explanation: `QuickSort range from index ${low} to ${high}.` });
      const pi = partition(low, high);
      quickSort(low, pi - 1);
      quickSort(pi + 1, high);
    }
  }

  function partition(low: number, high: number): number {
    const pivot = arr[high];
    steps.push({ data: [...arr], highlights: { indices: [high] }, line: 3, explanation: `Set pivot = arr[${high}] (${pivot}).` });
    let i = low - 1;
    for (let j = low; j < high; j++) {
      steps.push({ data: [...arr], highlights: { indices: [j, high] }, line: 3, explanation: `Compare arr[${j}] (${arr[j]}) with pivot (${pivot}).` });
      if (arr[j] < pivot) {
        i++;
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        steps.push({ data: [...arr], highlights: { indices: [i, j] }, line: 3, explanation: `Swapped arr[${i}] and arr[${j}] since arr[j] < pivot.` });
      }
    }
    const temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    steps.push({ data: [...arr], highlights: { indices: [i + 1, high] }, line: 3, explanation: `Swapped pivot to its final position arr[${i + 1}].` });
    return i + 1;
  }

  quickSort(0, arr.length - 1);
  steps.push({ data: [...arr], highlights: { sorted: [...Array(arr.length).keys()] }, line: 5, explanation: "Quick Sort completed!" });
  return steps;
}

function heapSortGen(startArr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const arr = [...startArr];
  const n = arr.length;

  function heapify(size: number, idx: number) {
    let largest = idx;
    const l = 2 * idx + 1;
    const r = 2 * idx + 2;

    steps.push({ data: [...arr], highlights: { indices: [idx] }, line: 5, explanation: `Heapify node index ${idx}.` });

    if (l < size && arr[l] > arr[largest]) largest = l;
    if (r < size && arr[r] > arr[largest]) largest = r;

    if (largest !== idx) {
      steps.push({ data: [...arr], highlights: { indices: [idx, largest] }, line: 5, explanation: `Found larger child. Swap index ${idx} and child ${largest}.` });
      const swap = arr[idx];
      arr[idx] = arr[largest];
      arr[largest] = swap;
      heapify(size, largest);
    }
  }

  steps.push({ data: [...arr], highlights: {}, line: 1, explanation: "Start Heap Sort. Build Max Heap." });
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  steps.push({ data: [...arr], highlights: {}, line: 2, explanation: "Max Heap built. Extract elements one-by-one." });
  for (let i = n - 1; i > 0; i--) {
    steps.push({ data: [...arr], highlights: { indices: [0, i] }, line: 4, explanation: `Swap max item arr[0] (${arr[0]}) with end item arr[${i}] (${arr[i]}).` });
    const temp = arr[0];
    arr[0] = arr[i];
    arr[i] = temp;
    steps.push({ data: [...arr], highlights: { sorted: [...Array(n - i).keys()].map(x => n - 1 - x) }, line: 5, explanation: `Re-heapify remaining elements.` });
    heapify(i, 0);
  }

  steps.push({ data: [...arr], highlights: { sorted: [...Array(n).keys()] }, line: 5, explanation: "Heap Sort completed!" });
  return steps;
}

function countingSortGen(startArr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const arr = [...startArr];
  const n = arr.length;
  const max = Math.max(...arr);

  // Initialize counting array
  const count = Array(max + 1).fill(0);
  steps.push({ data: [...arr], highlights: {}, line: 1, explanation: `Count array size set to max element + 1 (${max + 1}).` });

  for (let i = 0; i < n; i++) {
    count[arr[i]]++;
    steps.push({ data: [...arr], highlights: { indices: [i] }, line: 3, explanation: `Increment count of value ${arr[i]} in count array.` });
  }

  for (let i = 1; i <= max; i++) {
    count[i] += count[i - 1];
  }
  steps.push({ data: [...arr], highlights: {}, line: 4, explanation: "Compute prefix sums of frequencies." });

  const output = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const val = arr[i];
    const pos = count[val] - 1;
    output[pos] = val;
    count[val]--;
    steps.push({ data: [...output], highlights: { indices: [pos] }, line: 6, explanation: `Place arr[${i}] (${val}) in output array at index ${pos}.` });
  }

  steps.push({ data: [...output], highlights: { sorted: [...Array(n).keys()] }, line: 6, explanation: "Counting Sort completed!" });
  return steps;
}

function radixSortGen(startArr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const arr = [...startArr];
  const max = Math.max(...arr);

  steps.push({ data: [...arr], highlights: {}, line: 1, explanation: "Find max element to determine digit count." });

  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    steps.push({ data: [...arr], highlights: {}, line: 3, explanation: `Sort by digit place value: ${exp}` });
    
    // Simple counting sort by digit place
    const output = Array(arr.length).fill(0);
    const count = Array(10).fill(0);

    for (let i = 0; i < arr.length; i++) {
      const digit = Math.floor(arr[i] / exp) % 10;
      count[digit]++;
    }

    for (let i = 1; i < 10; i++) {
      count[i] += count[i - 1];
    }

    for (let i = arr.length - 1; i >= 0; i--) {
      const digit = Math.floor(arr[i] / exp) % 10;
      const pos = count[digit] - 1;
      output[pos] = arr[i];
      count[digit]--;
    }

    for (let i = 0; i < arr.length; i++) {
      arr[i] = output[i];
    }
    steps.push({ data: [...arr], highlights: {}, line: 4, explanation: `Array state after digit placement sorting.` });
  }

  steps.push({ data: [...arr], highlights: { sorted: [...Array(arr.length).keys()] }, line: 4, explanation: "Radix Sort completed!" });
  return steps;
}

function bucketSortGen(startArr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const arr = [...startArr];
  const n = arr.length;
  const max = Math.max(...arr);

  steps.push({ data: [...arr], highlights: {}, line: 1, explanation: `Initialize bucket arrays. Count = ${n}` });

  const buckets: number[][] = Array.from({ length: n }, () => []);
  for (let i = 0; i < n; i++) {
    const bucketIndex = Math.floor((arr[i] / (max + 1)) * n);
    buckets[bucketIndex].push(arr[i]);
    steps.push({ data: [...arr], highlights: { indices: [i] }, line: 3, explanation: `Insert arr[${i}] (${arr[i]}) in bucket index ${bucketIndex}.` });
  }

  let idx = 0;
  for (let i = 0; i < n; i++) {
    buckets[i].sort((a, b) => a - b);
    for (let j = 0; j < buckets[i].length; j++) {
      arr[idx++] = buckets[i][j];
    }
    steps.push({ data: [...arr], highlights: { indices: [...Array(idx).keys()] }, line: 4, explanation: `Sort bucket index ${i} and append to array.` });
  }

  steps.push({ data: [...arr], highlights: { sorted: [...Array(n).keys()] }, line: 5, explanation: "Bucket Sort completed!" });
  return steps;
}

// ==========================================
// 2. SEARCHING ALGORITHMS
// ==========================================

function linearSearchGen(arr: number[], target: number): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const n = arr.length;

  steps.push({ data: [...arr], highlights: {}, line: 1, explanation: `Start Linear Search for target = ${target}.` });

  for (let i = 0; i < n; i++) {
    steps.push({ data: [...arr], highlights: { indices: [i] }, line: 2, explanation: `Check element at index ${i}: arr[${i}] == ${arr[i]}` });
    if (arr[i] === target) {
      steps.push({ data: [...arr], highlights: { sorted: [i] }, line: 3, explanation: `Match found! Target is at index ${i}.` });
      return steps;
    }
  }

  steps.push({ data: [...arr], highlights: {}, line: 5, explanation: "Target not found in array." });
  return steps;
}

function binarySearchGen(startArr: number[], target: number): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const arr = [...startArr].sort((a, b) => a - b); // Ensure sorted
  const n = arr.length;

  steps.push({ data: [...arr], highlights: {}, line: 1, explanation: `Sort array and search target = ${target}.` });

  let left = 0, right = n - 1;
  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);
    steps.push({
      data: [...arr],
      highlights: {
        indices: [mid],
        pointers: [
          { name: "L", index: left, color: "text-cyan-400" },
          { name: "R", index: right, color: "text-rose-400" }
        ]
      },
      line: 3,
      explanation: `Set mid = ${mid}. Range bounds are [L: ${left}, R: ${right}].`
    });

    if (arr[mid] === target) {
      steps.push({ data: [...arr], highlights: { sorted: [mid] }, line: 5, explanation: `Found target! Match is at index ${mid}.` });
      return steps;
    } else if (arr[mid] < target) {
      left = mid + 1;
      steps.push({ data: [...arr], highlights: {}, line: 6, explanation: `Since arr[mid] (${arr[mid]}) < target (${target}), search right half.` });
    } else {
      right = mid - 1;
      steps.push({ data: [...arr], highlights: {}, line: 7, explanation: `Since arr[mid] (${arr[mid]}) > target (${target}), search left half.` });
    }
  }

  steps.push({ data: [...arr], highlights: {}, line: 8, explanation: "Target not found in array." });
  return steps;
}

function jumpSearchGen(startArr: number[], target: number): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const arr = [...startArr].sort((a, b) => a - b);
  const n = arr.length;
  const m = Math.floor(Math.sqrt(n));

  steps.push({ data: [...arr], highlights: {}, line: 1, explanation: `Jump search for target = ${target}. Jump size = ${m}.` });

  let prev = 0;
  let step = m;
  
  while (arr[Math.min(step, n) - 1] < target) {
    steps.push({
      data: [...arr],
      highlights: {
        indices: [Math.min(step, n) - 1],
        pointers: [{ name: "Prev", index: prev, color: "text-cyan-400" }]
      },
      line: 4,
      explanation: `Jump block check index = ${Math.min(step, n) - 1}. arr[index] < target, jump forward.`
    });
    prev = step;
    step += m;
    if (prev >= n) {
      steps.push({ data: [...arr], highlights: {}, line: 6, explanation: "Jump bounds exceeded. Target not found." });
      return steps;
    }
  }

  steps.push({ data: [...arr], highlights: {}, line: 7, explanation: "Target range block found. Run linear scan backwards." });
  while (arr[prev] < target) {
    steps.push({
      data: [...arr],
      highlights: { indices: [prev] },
      line: 8,
      explanation: `Linear scan at index ${prev}. arr[prev] (${arr[prev]}) < target.`
    });
    prev++;
    if (prev === Math.min(step, n)) {
      steps.push({ data: [...arr], highlights: {}, line: 8, explanation: "Reached block boundary. Target not found." });
      return steps;
    }
  }

  if (arr[prev] === target) {
    steps.push({ data: [...arr], highlights: { sorted: [prev] }, line: 9, explanation: `Found target! Match is at index ${prev}.` });
  } else {
    steps.push({ data: [...arr], highlights: {}, line: 10, explanation: "Target not found in array." });
  }
  return steps;
}

// ==========================================
// 3. LINKED LIST ALGORITHMS
// ==========================================

function singlyListGen(startArr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const listState: number[] = [];

  steps.push({ data: [...listState], highlights: {}, line: 1, explanation: "Initialize Singly Linked List." });

  for (let i = 0; i < startArr.length; i++) {
    const val = startArr[i];
    listState.push(val);
    steps.push({
      data: [...listState],
      highlights: { indices: [listState.length - 1] },
      line: 6,
      explanation: `Insert node with value ${val} at the end of list.`
    });
  }
  return steps;
}

function doublyListGen(startArr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const listState: number[] = [];

  steps.push({ data: [...listState], highlights: {}, line: 1, explanation: "Initialize Doubly Linked List." });

  for (let i = 0; i < startArr.length; i++) {
    const val = startArr[i];
    listState.push(val);
    steps.push({
      data: [...listState],
      highlights: { indices: [listState.length - 1] },
      line: 7,
      explanation: `Insert node with value ${val}. Establish backward links (.prev = curr).`
    });
  }
  return steps;
}

function circularListGen(startArr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const listState: number[] = [];

  steps.push({ data: [...listState], highlights: {}, line: 1, explanation: "Initialize Circular Linked List." });

  for (let i = 0; i < startArr.length; i++) {
    const val = startArr[i];
    listState.push(val);
    steps.push({
      data: [...listState],
      highlights: { indices: [listState.length - 1] },
      line: 8,
      explanation: `Insert node with value ${val}. Last node points back to head (${listState[0]}).`
    });
  }
  return steps;
}

// ==========================================
// 4. STACKS & QUEUES
// ==========================================

function stackGen(startArr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const stack: number[] = [];

  steps.push({ data: [...stack], highlights: {}, line: 1, explanation: "Initialize empty Stack." });

  // Simulate pushes
  for (let i = 0; i < startArr.length; i++) {
    const val = startArr[i];
    stack.push(val);
    steps.push({ data: [...stack], highlights: { indices: [stack.length - 1] }, line: 2, explanation: `Push ${val} onto top of the stack.` });
  }

  // Simulate pops
  while (stack.length > 0) {
    const popped = stack.pop();
    steps.push({ data: [...stack], highlights: {}, line: 4, explanation: `Pop top element ${popped} off stack.` });
  }

  return steps;
}

function queueGen(startArr: number[]): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const queue: number[] = [];

  steps.push({ data: [...queue], highlights: {}, line: 1, explanation: "Initialize empty Queue." });

  // Simulate enqueues
  for (let i = 0; i < startArr.length; i++) {
    const val = startArr[i];
    queue.push(val);
    steps.push({ data: [...queue], highlights: { indices: [queue.length - 1] }, line: 2, explanation: `Enqueue ${val} at tail of queue.` });
  }

  // Simulate dequeues
  while (queue.length > 0) {
    const dequeued = queue.shift();
    steps.push({ data: [...queue], highlights: {}, line: 4, explanation: `Dequeue front element ${dequeued} from head of queue.` });
  }

  return steps;
}

// ==========================================
// 5. TREES VISUALIZATION
// ==========================================

export interface TreeNode {
  id: string;
  value: string;
  left?: TreeNode;
  right?: TreeNode;
  height?: number;
  balance?: number;
}

function binaryTreeGen(): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  // Hardcoded simple tree structure for traversal
  const tree: TreeNode = {
    id: "A", value: "40",
    left: {
      id: "B", value: "20",
      left: { id: "D", value: "10" },
      right: { id: "E", value: "30" }
    },
    right: {
      id: "C", value: "60",
      left: { id: "F", value: "50" },
      right: { id: "G", value: "70" }
    }
  };

  const traversed: string[] = [];
  function inorder(node?: TreeNode) {
    if (!node) return;
    steps.push({ data: tree, highlights: { activeNodes: [node.id] }, line: 2, explanation: `Check node ${node.value}. Traverse Left subtree.` });
    inorder(node.left);
    
    traversed.push(node.value);
    steps.push({ data: tree, highlights: { activeNodes: [node.id], sorted: traversed.map((_, idx) => idx) }, line: 4, explanation: `Visit node root: ${node.value}. Path: ${traversed.join(" -> ")}` });
    
    inorder(node.right);
  }

  inorder(tree);
  steps.push({ data: tree, highlights: {}, line: 5, explanation: "Inorder traversal completed!" });
  return steps;
}

function bstGen(): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  let root: TreeNode | undefined = undefined;

  const insertVals = [40, 20, 60, 10, 30];

  function insertBST(node: TreeNode | undefined, val: number, id: string): TreeNode {
    if (!node) {
      steps.push({ data: root, highlights: { activeNodes: [id] }, line: 2, explanation: `Create new node ${val}.` });
      return { id, value: String(val) };
    }
    steps.push({ data: root, highlights: { activeNodes: [node.id] }, line: 3, explanation: `Compare ${val} with node ${node.value}.` });
    if (val < parseInt(node.value, 10)) {
      node.left = insertBST(node.left, val, id);
    } else {
      node.right = insertBST(node.right, val, id);
    }
    return node;
  }

  insertVals.forEach((val, idx) => {
    const id = `Node_${idx}`;
    if (!root) {
      root = { id, value: String(val) };
      steps.push({ data: root, highlights: { activeNodes: [id] }, line: 2, explanation: `Set root of BST to ${val}.` });
    } else {
      insertBST(root, val, id);
    }
  });

  return steps;
}

function avlGen(): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  
  // AVL simulation is mocked to show insertion and rotation steps
  const finalAVL: TreeNode = {
    id: "Root", value: "30",
    left: { id: "Left", value: "20" },
    right: { id: "Right", value: "40" }
  };
  
  steps.push({ data: finalAVL, highlights: {}, line: 1, explanation: "Start AVL insertion. Node 20 is root." });
  steps.push({ data: finalAVL, highlights: { activeNodes: ["Left"] }, line: 2, explanation: "Insert 30 as right child." });
  steps.push({ data: finalAVL, highlights: { activeNodes: ["Right"] }, line: 3, explanation: "Insert 40 as right-right child. Imbalance detected." });
  steps.push({ data: finalAVL, highlights: { activeNodes: ["Root"] }, line: 5, explanation: "Perform Left Rotation around root. Node 30 becomes root. AVL tree is balanced." });
  return steps;
}

function trieGen(): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  // Trie node mock representation
  const trie = {
    id: "root", value: "*",
    children: [
      {
        id: "c", value: "c",
        children: [
          {
            id: "a", value: "a",
            children: [{ id: "t", value: "t", isWordEnd: true }]
          }
        ]
      }
    ]
  };

  steps.push({ data: trie, highlights: { activeNodes: ["root"] }, line: 2, explanation: "Starting insert of word 'cat' in Trie." });
  steps.push({ data: trie, highlights: { activeNodes: ["c"] }, line: 4, explanation: "Insert character 'c' in root children." });
  steps.push({ data: trie, highlights: { activeNodes: ["a"] }, line: 4, explanation: "Insert character 'a' in node 'c'." });
  steps.push({ data: trie, highlights: { activeNodes: ["t"] }, line: 5, explanation: "Insert character 't' in node 'a'. Set word terminal mark." });
  return steps;
}

function segmentTreeGen(): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const segTree: TreeNode = {
    id: "R", value: "10 (Sum)",
    left: {
      id: "L1", value: "3",
      left: { id: "L2", value: "1" },
      right: { id: "R2", value: "2" }
    },
    right: {
      id: "R1", value: "7",
      left: { id: "L3", value: "3" },
      right: { id: "R3", value: "4" }
    }
  };

  steps.push({ data: segTree, highlights: { activeNodes: ["L2"] }, line: 3, explanation: "Build base leaf node: arr[0] = 1." });
  steps.push({ data: segTree, highlights: { activeNodes: ["R2"] }, line: 3, explanation: "Build base leaf node: arr[1] = 2." });
  steps.push({ data: segTree, highlights: { activeNodes: ["L1"] }, line: 6, explanation: "Compute parent node value = 1 + 2 = 3." });
  return steps;
}

// ==========================================
// 6. GRAPH ALGORITHMS
// ==========================================

export interface GraphData {
  nodes: { id: string; x: number; y: number }[];
  edges: { u: string; v: string; weight?: number }[];
}

const SAMPLE_GRAPH: GraphData = {
  nodes: [
    { id: "A", x: 100, y: 150 },
    { id: "B", x: 250, y: 70 },
    { id: "C", x: 250, y: 230 },
    { id: "D", x: 400, y: 150 }
  ],
  edges: [
    { u: "A", v: "B", weight: 3 },
    { u: "A", v: "C", weight: 5 },
    { u: "B", v: "C", weight: 1 },
    { u: "B", v: "D", weight: 2 },
    { u: "C", v: "D", weight: 4 }
  ]
};

function bfsGen(): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  steps.push({ data: SAMPLE_GRAPH, highlights: {}, line: 1, explanation: "Initialize BFS queue with starting node 'A'." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeNodes: ["A"] }, line: 2, explanation: "Enqueue 'A'. visited['A'] = true." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeNodes: ["B", "C"], activeEdges: ["A-B", "A-C"] }, line: 7, explanation: "Dequeue 'A'. Enqueue unvisited neighbors 'B' and 'C'." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeNodes: ["D"], activeEdges: ["B-D"] }, line: 7, explanation: "Dequeue 'B'. Enqueue neighbor 'D'. 'C' is already visited." });
  return steps;
}

function dfsGen(): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  steps.push({ data: SAMPLE_GRAPH, highlights: {}, line: 1, explanation: "Start DFS traversal at node 'A'." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeNodes: ["A"] }, line: 2, explanation: "Visit node 'A'. Mark visited['A'] = true." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeNodes: ["B"], activeEdges: ["A-B"] }, line: 5, explanation: "Recursive DFS call on neighbor 'B'." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeNodes: ["C"], activeEdges: ["B-C"] }, line: 5, explanation: "Recursive DFS call on neighbor 'C'." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeNodes: ["D"], activeEdges: ["C-D"] }, line: 5, explanation: "Recursive DFS call on neighbor 'D'." });
  return steps;
}

function dijkstraGen(): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  steps.push({ data: SAMPLE_GRAPH, highlights: {}, line: 1, explanation: "Set dist['A'] = 0. Other distances to Infinity." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeNodes: ["A"] }, line: 2, explanation: "Process node 'A'. Push node to Priority Queue." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeNodes: ["B", "C"], activeEdges: ["A-B", "A-C"] }, line: 5, explanation: "Update weights: dist['B'] = 3, dist['C'] = 5." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeNodes: ["D"], activeEdges: ["B-D"] }, line: 5, explanation: "Process node 'B'. Update weight of neighbor 'D': dist['D'] = 3 + 2 = 5." });
  return steps;
}

function primGen(): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeNodes: ["A"] }, line: 1, explanation: "Add root 'A' to tree. Push edges {A-B, A-C} to queue." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeNodes: ["A", "B"], activeEdges: ["A-B"] }, line: 3, explanation: "Extract cheapest edge A-B (weight: 3). Add node 'B' to MST." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeNodes: ["A", "B", "C"], activeEdges: ["A-B", "B-C"] }, line: 3, explanation: "Extract cheapest edge B-C (weight: 1). Add node 'C' to MST." });
  return steps;
}

function kruskalGen(): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  steps.push({ data: SAMPLE_GRAPH, highlights: {}, line: 1, explanation: "Sort edges by weight: B-C (1), B-D (2), A-B (3), C-D (4), A-C (5)." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeEdges: ["B-C"] }, line: 4, explanation: "Insert edge B-C (weight 1). No cycle formed." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeEdges: ["B-C", "B-D"] }, line: 4, explanation: "Insert edge B-D (weight 2). No cycle formed." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeEdges: ["B-C", "B-D", "A-B"] }, line: 4, explanation: "Insert edge A-B (weight 3). MST contains 3 edges. Completed!" });
  return steps;
}

function topoSortGen(): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  steps.push({ data: SAMPLE_GRAPH, highlights: {}, line: 1, explanation: "Calculate in-degrees: A (0), B (1), C (2), D (2)." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeNodes: ["A"] }, line: 3, explanation: "Enqueue starting nodes with in-degree = 0 ('A')." });
  steps.push({ data: SAMPLE_GRAPH, highlights: { activeNodes: ["B", "C"], activeEdges: ["A-B", "A-C"] }, line: 5, explanation: "Dequeue 'A'. Decrement in-degrees: B (0), C (1). Enqueue 'B'." });
  return steps;
}

// ==========================================
// 7. RECURSION VISUALIZER
// ==========================================

function factorialGen(n: number): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const stack: { label: string; depth: number }[] = [];

  function fact(val: number, depth: number): number {
    stack.push({ label: `factorial(${val})`, depth });
    steps.push({
      data: val,
      highlights: { recursionStack: [...stack] },
      line: 1,
      explanation: `Calling factorial(${val}). Push to stack.`
    });

    if (val <= 1) {
      steps.push({
        data: val,
        highlights: { recursionStack: [...stack] },
        line: 2,
        explanation: `Base case factorial(1) reached. Return 1.`
      });
      stack.pop();
      return 1;
    }

    const res = val * fact(val - 1, depth + 1);
    stack.pop();
    steps.push({
      data: res,
      highlights: { recursionStack: [...stack] },
      line: 3,
      explanation: `Resolve factorial(${val}) = ${val} * factorial(${val - 1}) = ${res}. Pop stack.`
    });
    return res;
  }

  fact(n, 1);
  return steps;
}

function fibonacciRecGen(n: number): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const stack: { label: string; depth: number }[] = [];

  function fib(val: number, depth: number): number {
    stack.push({ label: `fib(${val})`, depth });
    steps.push({
      data: val,
      highlights: { recursionStack: [...stack] },
      line: 1,
      explanation: `Call fib(${val}).`
    });

    if (val <= 1) {
      steps.push({
        data: val,
        highlights: { recursionStack: [...stack] },
        line: 2,
        explanation: `Base case fib(${val}) = ${val}.`
      });
      stack.pop();
      return val;
    }

    const res = fib(val - 1, depth + 1) + fib(val - 2, depth + 1);
    stack.pop();
    steps.push({
      data: res,
      highlights: { recursionStack: [...stack] },
      line: 3,
      explanation: `Resolve fib(${val}) = ${res}.`
    });
    return res;
  }

  fib(n, 1);
  return steps;
}

function hanoiGen(n: number): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const pegs: number[][] = [
    [...Array(n).keys()].map(x => n - x), // Peg A: e.g. [3, 2, 1]
    [], // Peg B
    []  // Peg C
  ];

  steps.push({
    data: n,
    highlights: { hanoiState: { pegs: JSON.parse(JSON.stringify(pegs)) } },
    line: 1,
    explanation: `Start Hanoi solver for ${n} disks. Peg 0 -> Peg 2.`
  });

  function solve(numDisks: number, source: number, target: number, aux: number) {
    if (numDisks === 1) {
      const disk = pegs[source].pop()!;
      pegs[target].push(disk);
      steps.push({
        data: numDisks,
        highlights: { hanoiState: { pegs: JSON.parse(JSON.stringify(pegs)) } },
        line: 2,
        explanation: `Move disk ${disk} from peg ${source} to peg ${target}.`
      });
      return;
    }
    solve(numDisks - 1, source, aux, target);
    
    const disk = pegs[source].pop()!;
    pegs[target].push(disk);
    steps.push({
      data: numDisks,
      highlights: { hanoiState: { pegs: JSON.parse(JSON.stringify(pegs)) } },
      line: 4,
      explanation: `Move disk ${disk} from peg ${source} to peg ${target}.`
    });

    solve(numDisks - 1, aux, target, source);
  }

  solve(n, 0, 2, 1);
  return steps;
}

function nqueensGen(n: number): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const board = Array(n).fill(-1); // board[row] = col

  steps.push({
    data: n,
    highlights: { nqueensBoard: [...board] },
    line: 1,
    explanation: `Start backtracking queen placements for N = ${n}.`
  });

  function isSafe(row: number, col: number): boolean {
    for (let i = 0; i < row; i++) {
      if (board[i] === col) return false;
      if (Math.abs(board[i] - col) === Math.abs(i - row)) return false;
    }
    return true;
  }

  function solve(row: number): boolean {
    if (row === n) {
      steps.push({
        data: n,
        highlights: { nqueensBoard: [...board] },
        line: 2,
        explanation: "All queens placed successfully!"
      });
      return true;
    }

    for (let col = 0; col < n; col++) {
      board[row] = col;
      steps.push({
        data: n,
        highlights: { nqueensBoard: [...board], indices: [row * n + col] },
        line: 4,
        explanation: `Try placing queen at row ${row}, col ${col}.`
      });

      if (isSafe(row, col)) {
        steps.push({
          data: n,
          highlights: { nqueensBoard: [...board] },
          line: 5,
          explanation: `Placement safe. Recurse to row ${row + 1}.`
        });
        if (solve(row + 1)) return true;
      }

      board[row] = -1;
      steps.push({
        data: n,
        highlights: { nqueensBoard: [...board] },
        line: 7,
        explanation: `Conflict detected or dead end. Backtrack from row ${row}, col ${col}.`
      });
    }
    return false;
  }

  solve(0);
  return steps;
}

// ==========================================
// 8. DYNAMIC PROGRAMMING
// ==========================================

function knapsackGen(): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const weights = [2, 3, 4];
  const values = [3, 4, 5];
  const W = 5;
  const n = weights.length;

  const dp = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));

  steps.push({
    data: dp,
    highlights: { matrixCells: [] },
    line: 1,
    explanation: "Initialize DP grid of size (N+1) x (W+1) with zeros."
  });

  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= W; w++) {
      const activeCells: { r: number; c: number; status: "active" | "check" | "found" | "inactive" }[] = [{ r: i, c: w, status: "active" }];
      steps.push({
        data: JSON.parse(JSON.stringify(dp)),
        highlights: { matrixCells: activeCells },
        line: 3,
        explanation: `Evaluate item ${i} (wt: ${weights[i-1]}, val: ${values[i-1]}) at weight limit ${w}.`
      });

      if (weights[i - 1] <= w) {
        dp[i][w] = Math.max(values[i - 1] + dp[i - 1][w - weights[i - 1]], dp[i - 1][w]);
        activeCells.push({ r: i - 1, c: w - weights[i - 1], status: "check" as const });
      } else {
        dp[i][w] = dp[i - 1][w];
      }

      steps.push({
        data: JSON.parse(JSON.stringify(dp)),
        highlights: { matrixCells: activeCells },
        line: 6,
        explanation: `Set dp[${i}][${w}] = ${dp[i][w]}.`
      });
    }
  }

  return steps;
}

function coinChangeGen(): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const coins = [1, 2, 5];
  const amount = 5;

  const dp = Array(amount + 1).fill(99); // infinity mock
  dp[0] = 0;

  steps.push({
    data: [dp],
    highlights: {},
    line: 1,
    explanation: "Initialize DP array of size amount + 1. Base case dp[0] = 0."
  });

  for (const coin of coins) {
    for (let i = coin; i <= amount; i++) {
      steps.push({
        data: [dp],
        highlights: { matrixCells: [{ r: 0, c: i, status: "active" as const }] },
        line: 4,
        explanation: `Evaluate coin value ${coin} at amount subproblem = ${i}.`
      });
      dp[i] = Math.min(dp[i], dp[i - coin] + 1);
      steps.push({
        data: [dp],
        highlights: { matrixCells: [{ r: 0, c: i, status: "found" as const }, { r: 0, c: i - coin, status: "check" as const }] },
        line: 5,
        explanation: `Updated dp[${i}] = ${dp[i]}.`
      });
    }
  }
  return steps;
}

function lcsGen(): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const S1 = "BAT";
  const S2 = "CAT";
  const m = S1.length;
  const n = S2.length;

  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  steps.push({
    data: dp,
    highlights: {},
    line: 1,
    explanation: `Start LCS between "${S1}" and "${S2}". Initialize grid.`
  });

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cells: { r: number; c: number; status: "active" | "check" | "found" | "inactive" }[] = [{ r: i, c: j, status: "active" }];
      if (S1[i - 1] === S2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
        cells.push({ r: i - 1, c: j - 1, status: "check" as const });
        steps.push({
          data: JSON.parse(JSON.stringify(dp)),
          highlights: { matrixCells: cells },
          line: 5,
          explanation: `Characters S1[${i - 1}] and S2[${j - 1}] match ('${S1[i - 1]}'). Increment diagonal.`
        });
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        cells.push({ r: i - 1, c: j, status: "check" as const }, { r: i, c: j - 1, status: "check" as const });
        steps.push({
          data: JSON.parse(JSON.stringify(dp)),
          highlights: { matrixCells: cells },
          line: 6,
          explanation: `Mismatch. Set cell value to max of top and left.`
        });
      }
    }
  }
  return steps;
}

function fibonacciDpGen(n: number): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const dp = Array(n + 1).fill(0);
  dp[1] = 1;

  steps.push({ data: [dp], highlights: {}, line: 2, explanation: "Set base cases: dp[0] = 0, dp[1] = 1." });

  for (let i = 2; i <= n; i++) {
    steps.push({ data: [dp], highlights: { matrixCells: [{ r: 0, c: i, status: "active" as const }] }, line: 4, explanation: `Compute dp[${i}] = dp[${i - 1}] + dp[${i - 2}].` });
    dp[i] = dp[i - 1] + dp[i - 2];
    steps.push({
      data: [dp],
      highlights: { matrixCells: [{ r: 0, c: i, status: "found" as const }, { r: 0, c: i - 1, status: "check" as const }, { r: 0, c: i - 2, status: "check" as const }] },
      line: 5,
      explanation: `Tabulated value: dp[${i}] = ${dp[i]}.`
    });
  }
  return steps;
}

// ==========================================
// 9. TWO POINTER & SLIDING WINDOW
// ==========================================

function twoSumGen(startArr: number[], target: number): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const arr = [...startArr].sort((a, b) => a - b);
  const n = arr.length;

  steps.push({ data: [...arr], highlights: {}, line: 1, explanation: `Sort array. Search two elements that sum to target = ${target}.` });

  let l = 0, r = n - 1;
  while (l < r) {
    const sum = arr[l] + arr[r];
    steps.push({
      data: [...arr],
      highlights: {
        indices: [l, r],
        pointers: [
          { name: "L", index: l, color: "text-cyan-400" },
          { name: "R", index: r, color: "text-rose-400" }
        ]
      },
      line: 3,
      explanation: `Pointers L = ${l}, R = ${r}. Current Sum = arr[L] (${arr[l]}) + arr[R] (${arr[r]}) = ${sum}.`
    });

    if (sum === target) {
      steps.push({ data: [...arr], highlights: { sorted: [l, r] }, line: 5, explanation: `Match found! arr[${l}] (${arr[l]}) + arr[${r}] (${arr[r]}) == target.` });
      return steps;
    } else if (sum < target) {
      l++;
      steps.push({ data: [...arr], highlights: {}, line: 6, explanation: `Sum ${sum} < target (${target}). Increment Left pointer to ${l}.` });
    } else {
      r--;
      steps.push({ data: [...arr], highlights: {}, line: 7, explanation: `Sum ${sum} > target (${target}). Decrement Right pointer to ${r}.` });
    }
  }

  steps.push({ data: [...arr], highlights: {}, line: 7, explanation: "Target sum pair not found." });
  return steps;
}

function slidingWindowGen(arr: number[], k: number): VisualizerStep[] {
  const steps: VisualizerStep[] = [];
  const n = arr.length;

  steps.push({ data: [...arr], highlights: {}, line: 1, explanation: `Find max sum of subarray of size K = ${k}.` });

  let currentSum = 0;
  for (let i = 0; i < k; i++) currentSum += arr[i];
  let maxSum = currentSum;

  steps.push({
    data: [...arr],
    highlights: {
      indices: [...Array(k).keys()],
      pointers: [{ name: "i", index: k - 1 }]
    },
    line: 2,
    explanation: `Initialize window [0, ${k - 1}]. Initial Sum = ${currentSum}.`
  });

  for (let i = k; i < n; i++) {
    const prevSum = currentSum;
    currentSum = currentSum + arr[i] - arr[i - k];
    maxSum = Math.max(maxSum, currentSum);

    const activeIndices = [];
    for (let idx = i - k + 1; idx <= i; idx++) activeIndices.push(idx);

    steps.push({
      data: [...arr],
      highlights: {
        indices: activeIndices,
        pointers: [
          { name: "i-k", index: i - k, color: "text-rose-400" },
          { name: "i", index: i, color: "text-cyan-400" }
        ]
      },
      line: 5,
      explanation: `Slide window to range [${i - k + 1}, ${i}]. Subtract arr[${i - k}] (${arr[i - k]}), Add arr[${i}] (${arr[i]}). New Sum = ${currentSum}. Max Sum = ${maxSum}.`
    });
  }

  steps.push({ data: [...arr], highlights: {}, line: 7, explanation: `Completed! Maximum subarray sum is ${maxSum}.` });
  return steps;
}
