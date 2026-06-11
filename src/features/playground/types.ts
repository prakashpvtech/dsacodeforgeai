export type AlgorithmCategory =
  | "sorting"
  | "searching"
  | "linkedlist"
  | "stacksqueues"
  | "trees"
  | "graphs"
  | "recursion"
  | "dp"
  | "twopointer";

export type AlgorithmId =
  // Sorting
  | "bubble" | "insertion" | "merge" | "quick" | "heap" | "counting" | "radix" | "bucket"
  // Searching
  | "linear" | "binary" | "jump"
  // Linked list
  | "singly" | "doubly" | "circular"
  // Stacks & Queues
  | "stack" | "queue"
  // Trees
  | "binarytree" | "bst" | "avl" | "trie" | "segmenttree"
  // Graphs
  | "bfs" | "dfs" | "dijkstra" | "prim" | "kruskal" | "topological"
  // Recursion
  | "factorial" | "fibonacci_rec" | "hanoi" | "nqueens"
  // DP
  | "knapsack" | "coinchange" | "lcs" | "fibonacci_dp"
  // Two Pointer & Sliding Window
  | "twosum" | "slidingwindow";

export interface AlgorithmMetadata {
  id: AlgorithmId;
  name: string;
  category: AlgorithmCategory;
  complexity: {
    timeBest: string;
    timeAvg: string;
    timeWorst: string;
    space: string;
  };
  description: string;
  pseudocode: string[];
}

export interface VisualizerStep {
  data: any; // Holds the visual state (e.g. array, tree nodes, graph components, DP grid)
  highlights: {
    indices?: number[]; // indices of array elements being accessed/compared
    sorted?: number[]; // indices of array elements confirmed sorted
    activeNodes?: string[]; // tree/graph active node IDs
    activeEdges?: string[]; // graph active edge IDs (e.g. "A-B")
    pointers?: { name: string; index: number; color?: string }[]; // pointers like left/right/i/j
    matrixCells?: { r: number; c: number; status: "active" | "check" | "found" | "inactive" }[]; // for DP matrices
    recursionStack?: { label: string; depth: number }[]; // for recursion stacks
    hanoiState?: { pegs: number[][] }; // for Tower of Hanoi specifically
    nqueensBoard?: number[]; // for N-Queens chessboard cols placement (board[row] = col)
  };
  line: number; // 1-indexed code line to highlight
  explanation: string;
}
