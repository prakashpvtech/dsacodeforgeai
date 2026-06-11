import { AlgorithmMetadata, AlgorithmId } from "./types";

export const ALGORITHM_METADATA: Record<AlgorithmId, AlgorithmMetadata> = {
  // --- SORTING ---
  bubble: {
    id: "bubble",
    name: "Bubble Sort",
    category: "sorting",
    complexity: { timeBest: "O(N)", timeAvg: "O(N²)", timeWorst: "O(N²)", space: "O(1)" },
    description: "Repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order.",
    pseudocode: [
      "bubbleSort(arr):",
      "  for i from 0 to n - 1:",
      "    for j from 0 to n - i - 1:",
      "      if arr[j] > arr[j+1]:",
      "        swap(arr[j], arr[j+1])",
      "  return arr"
    ]
  },
  insertion: {
    id: "insertion",
    name: "Insertion Sort",
    category: "sorting",
    complexity: { timeBest: "O(N)", timeAvg: "O(N²)", timeWorst: "O(N²)", space: "O(1)" },
    description: "Builds the final sorted array one item at a time by inserting each new element into its proper position.",
    pseudocode: [
      "insertionSort(arr):",
      "  for i from 1 to n - 1:",
      "    key = arr[i]",
      "    j = i - 1",
      "    while j >= 0 and arr[j] > key:",
      "      arr[j + 1] = arr[j]",
      "      j = j - 1",
      "    arr[j + 1] = key"
    ]
  },
  merge: {
    id: "merge",
    name: "Merge Sort",
    category: "sorting",
    complexity: { timeBest: "O(N log N)", timeAvg: "O(N log N)", timeWorst: "O(N log N)", space: "O(N)" },
    description: "A divide-and-conquer algorithm that recursively splits the list in halves, sorts them, and merges them back together.",
    pseudocode: [
      "mergeSort(arr, l, r):",
      "  if l < r:",
      "    mid = l + (r - l) / 2",
      "    mergeSort(arr, l, mid)",
      "    mergeSort(arr, mid + 1, r)",
      "    merge(arr, l, mid, r)"
    ]
  },
  quick: {
    id: "quick",
    name: "Quick Sort",
    category: "sorting",
    complexity: { timeBest: "O(N log N)", timeAvg: "O(N log N)", timeWorst: "O(N²)", space: "O(log N)" },
    description: "Picks an element as pivot and partitions the array around it, such that smaller items are left and larger items are right.",
    pseudocode: [
      "quickSort(arr, low, high):",
      "  if low < high:",
      "    pi = partition(arr, low, high)",
      "    quickSort(arr, low, pi - 1)",
      "    quickSort(arr, pi + 1, high)"
    ]
  },
  heap: {
    id: "heap",
    name: "Heap Sort",
    category: "sorting",
    complexity: { timeBest: "O(N log N)", timeAvg: "O(N log N)", timeWorst: "O(N log N)", space: "O(1)" },
    description: "Visualizes the array as a binary tree, builds a Max Heap, and repeatedly extracts the maximum element to the end of the array.",
    pseudocode: [
      "heapSort(arr):",
      "  buildMaxHeap(arr)",
      "  for i from n - 1 down to 1:",
      "    swap(arr[0], arr[i])",
      "    maxHeapify(arr, 0, i)"
    ]
  },
  counting: {
    id: "counting",
    name: "Counting Sort",
    category: "sorting",
    complexity: { timeBest: "O(N + K)", timeAvg: "O(N + K)", timeWorst: "O(N + K)", space: "O(N + K)" },
    description: "A non-comparative sorting algorithm that counts the frequency of each distinct value to compute their sorted positions.",
    pseudocode: [
      "countingSort(arr):",
      "  count = array of zeros with size max(arr) + 1",
      "  for each value in arr: count[value]++",
      "  for i from 1 to max: count[i] += count[i - 1]",
      "  output = array of size n",
      "  for each value in arr: output[count[value] - 1] = value; count[value]--"
    ]
  },
  radix: {
    id: "radix",
    name: "Radix Sort",
    category: "sorting",
    complexity: { timeBest: "O(N * D)", timeAvg: "O(N * D)", timeWorst: "O(N * D)", space: "O(N + K)" },
    description: "Sorts integers digit by digit, from least significant digit (LSD) to most significant digit (MSD) using Counting Sort.",
    pseudocode: [
      "radixSort(arr):",
      "  maxVal = max(arr)",
      "  for exp = 1, 10, 100... while maxVal/exp > 0:",
      "    countingSortByDigit(arr, exp)"
    ]
  },
  bucket: {
    id: "bucket",
    name: "Bucket Sort",
    category: "sorting",
    complexity: { timeBest: "O(N + K)", timeAvg: "O(N + K)", timeWorst: "O(N²)", space: "O(N + K)" },
    description: "Distributes elements into a number of buckets, sorts each bucket individually (e.g. using Insertion Sort), and merges.",
    pseudocode: [
      "bucketSort(arr):",
      "  create k empty buckets",
      "  for each value in arr: insert value in bucket[val * k / max]",
      "  for each bucket: sortBucket(bucket)",
      "  concatenate all sorted buckets into arr"
    ]
  },

  // --- SEARCHING ---
  linear: {
    id: "linear",
    name: "Linear Search",
    category: "searching",
    complexity: { timeBest: "O(1)", timeAvg: "O(N)", timeWorst: "O(N)", space: "O(1)" },
    description: "Sequentially checks each element of the list until a match is found or the whole list has been searched.",
    pseudocode: [
      "linearSearch(arr, target):",
      "  for i from 0 to n - 1:",
      "    if arr[i] == target:",
      "      return i",
      "  return -1"
    ]
  },
  binary: {
    id: "binary",
    name: "Binary Search",
    category: "searching",
    complexity: { timeBest: "O(1)", timeAvg: "O(log N)", timeWorst: "O(log N)", space: "O(1)" },
    description: "Finds the position of a target value within a sorted array by repeatedly dividing the search interval in half.",
    pseudocode: [
      "binarySearch(arr, target):",
      "  left = 0, right = n - 1",
      "  while left <= right:",
      "    mid = left + (right - left) / 2",
      "    if arr[mid] == target: return mid",
      "    else if arr[mid] < target: left = mid + 1",
      "    else: right = mid - 1",
      "  return -1"
    ]
  },
  jump: {
    id: "jump",
    name: "Jump Search",
    category: "searching",
    complexity: { timeBest: "O(1)", timeAvg: "O(√N)", timeWorst: "O(√N)", space: "O(1)" },
    description: "Searches in a sorted array by jumping ahead by fixed blocks of size √N, then performing a linear search backwards in the block.",
    pseudocode: [
      "jumpSearch(arr, target):",
      "  step = floor(sqrt(n))",
      "  prev = 0",
      "  while arr[min(step, n)-1] < target:",
      "    prev = step; step += floor(sqrt(n))",
      "    if prev >= n: return -1",
      "  while arr[prev] < target:",
      "    prev++; if prev == min(step, n): return -1",
      "  if arr[prev] == target: return prev",
      "  return -1"
    ]
  },

  // --- LINKED LISTS ---
  singly: {
    id: "singly",
    name: "Singly Linked List",
    category: "linkedlist",
    complexity: { timeBest: "O(1)", timeAvg: "O(N)", timeWorst: "O(N)", space: "O(N)" },
    description: "A sequence of nodes where each node contains a data value and a pointer pointing to the next node in the chain.",
    pseudocode: [
      "insertAtEnd(head, val):",
      "  newNode = Node(val)",
      "  if head is null: return newNode",
      "  curr = head",
      "  while curr.next is not null: curr = curr.next",
      "  curr.next = newNode"
    ]
  },
  doubly: {
    id: "doubly",
    name: "Doubly Linked List",
    category: "linkedlist",
    complexity: { timeBest: "O(1)", timeAvg: "O(N)", timeWorst: "O(N)", space: "O(N)" },
    description: "A sequence of nodes where each node contains data and two pointers: one to the next node, and one to the previous node.",
    pseudocode: [
      "insertAtEndDouble(head, val):",
      "  newNode = Node(val)",
      "  if head is null: return newNode",
      "  curr = head",
      "  while curr.next is not null: curr = curr.next",
      "  curr.next = newNode",
      "  newNode.prev = curr"
    ]
  },
  circular: {
    id: "circular",
    name: "Circular Linked List",
    category: "linkedlist",
    complexity: { timeBest: "O(1)", timeAvg: "O(N)", timeWorst: "O(N)", space: "O(N)" },
    description: "A linked list where the last node points back to the first node, forming a continuous ring loop.",
    pseudocode: [
      "insertInCircular(head, val):",
      "  newNode = Node(val)",
      "  if head is null:",
      "    newNode.next = newNode; return newNode",
      "  curr = head",
      "  while curr.next is not head: curr = curr.next",
      "  curr.next = newNode",
      "  newNode.next = head"
    ]
  },

  // --- STACKS & QUEUES ---
  stack: {
    id: "stack",
    name: "Stack (LIFO)",
    category: "stacksqueues",
    complexity: { timeBest: "O(1)", timeAvg: "O(1)", timeWorst: "O(1)", space: "O(N)" },
    description: "Visualizes Last-In-First-Out (LIFO) behavior. Elements are pushed onto the top and popped off the top.",
    pseudocode: [
      "push(x):",
      "  arr[top++] = x",
      "pop():",
      "  return arr[--top]"
    ]
  },
  queue: {
    id: "queue",
    name: "Queue (FIFO)",
    category: "stacksqueues",
    complexity: { timeBest: "O(1)", timeAvg: "O(1)", timeWorst: "O(1)", space: "O(N)" },
    description: "Visualizes First-In-First-Out (FIFO) behavior. Elements are enqueued at the back tail and dequeued from the front head.",
    pseudocode: [
      "enqueue(x):",
      "  arr[tail++] = x",
      "dequeue():",
      "  return arr[head++]"
    ]
  },

  // --- TREES ---
  binarytree: {
    id: "binarytree",
    name: "Binary Tree (Inorder)",
    category: "trees",
    complexity: { timeBest: "O(N)", timeAvg: "O(N)", timeWorst: "O(N)", space: "O(H)" },
    description: "Traverses a binary tree where nodes can have up to two children, using Depth-First Inorder traversal (Left, Root, Right).",
    pseudocode: [
      "inorderTraversal(root):",
      "  if root is null: return",
      "  inorderTraversal(root.left)",
      "  visit(root.value)",
      "  inorderTraversal(root.right)"
    ]
  },
  bst: {
    id: "bst",
    name: "Binary Search Tree",
    category: "trees",
    complexity: { timeBest: "O(log N)", timeAvg: "O(log N)", timeWorst: "O(N)", space: "O(H)" },
    description: "Inserts nodes such that left subtree values < root value, and right subtree values > root value.",
    pseudocode: [
      "insertBST(root, val):",
      "  if root is null: return Node(val)",
      "  if val < root.val: root.left = insertBST(root.left, val)",
      "  else: root.right = insertBST(root.right, val)",
      "  return root"
    ]
  },
  avl: {
    id: "avl",
    name: "AVL Tree",
    category: "trees",
    complexity: { timeBest: "O(log N)", timeAvg: "O(log N)", timeWorst: "O(log N)", space: "O(N)" },
    description: "A self-balancing Binary Search Tree where the heights of any node's two children differ by at most one.",
    pseudocode: [
      "insertAVL(node, val):",
      "  node = insertBST(node, val)",
      "  balance = getBalance(node)",
      "  if balance > 1 and val < node.left.val: rotateRight(node)",
      "  if balance < -1 and val > node.right.val: rotateLeft(node)"
    ]
  },
  trie: {
    id: "trie",
    name: "Trie (Prefix Tree)",
    category: "trees",
    complexity: { timeBest: "O(L)", timeAvg: "O(L)", timeWorst: "O(L)", space: "O(words * L)" },
    description: "An ordered tree structure used to store strings, where nodes represent characters in strings. Perfect for search autocomplete.",
    pseudocode: [
      "insertTrie(root, word):",
      "  curr = root",
      "  for each char in word:",
      "    if char not in curr.children: curr.children[char] = TrieNode()",
      "    curr = curr.children[char]",
      "  curr.isWordEnd = true"
    ]
  },
  segmenttree: {
    id: "segmenttree",
    name: "Segment Tree",
    category: "trees",
    complexity: { timeBest: "O(log N)", timeAvg: "O(log N)", timeWorst: "O(log N)", space: "O(N)" },
    description: "A binary tree used for storing intervals or segments, allowing fast query sums or minimums on ranges in O(log N).",
    pseudocode: [
      "buildTree(node, start, end):",
      "  if start == end: tree[node] = arr[start]; return",
      "  mid = (start + end) / 2",
      "  buildTree(2*node, start, mid)",
      "  buildTree(2*node+1, mid+1, end)",
      "  tree[node] = tree[2*node] + tree[2*node+1]"
    ]
  },

  // --- GRAPHS ---
  bfs: {
    id: "bfs",
    name: "Breadth-First Search",
    category: "graphs",
    complexity: { timeBest: "O(V + E)", timeAvg: "O(V + E)", timeWorst: "O(V + E)", space: "O(V)" },
    description: "Explores nodes level-by-level using a FIFO Queue to find shortest paths in unweighted graphs.",
    pseudocode: [
      "bfs(startNode):",
      "  queue.enqueue(startNode)",
      "  visited[startNode] = true",
      "  while queue is not empty:",
      "    curr = queue.dequeue()",
      "    for neighbor in neighbors(curr):",
      "      if not visited[neighbor]: queue.enqueue(neighbor); visited[neighbor] = true"
    ]
  },
  dfs: {
    id: "dfs",
    name: "Depth-First Search",
    category: "graphs",
    complexity: { timeBest: "O(V + E)", timeAvg: "O(V + E)", timeWorst: "O(V + E)", space: "O(V)" },
    description: "Explores nodes as deep as possible along each branch before backtracking, using recursion or a LIFO Stack.",
    pseudocode: [
      "dfs(node):",
      "  visited[node] = true",
      "  visit(node)",
      "  for neighbor in neighbors(node):",
      "    if not visited[neighbor]: dfs(neighbor)"
    ]
  },
  dijkstra: {
    id: "dijkstra",
    name: "Dijkstra's Shortest Path",
    category: "graphs",
    complexity: { timeBest: "O(V²)", timeAvg: "O((V+E) log V)", timeWorst: "O((V+E) log V)", space: "O(V)" },
    description: "Computes the shortest paths from a single source node to all other nodes in a weighted graph with non-negative edge weights.",
    pseudocode: [
      "dijkstra(source):",
      "  dist[source] = 0; pq.push({0, source})",
      "  while pq is not empty:",
      "    {d, u} = pq.pop()",
      "    for {v, weight} in neighbors(u):",
      "      if dist[u] + weight < dist[v]: dist[v] = dist[u] + weight; pq.push({dist[v], v})"
    ]
  },
  prim: {
    id: "prim",
    name: "Prim's MST Algorithm",
    category: "graphs",
    complexity: { timeBest: "O(V²)", timeAvg: "O((V+E) log V)", timeWorst: "O((V+E) log V)", space: "O(V)" },
    description: "Builds a Minimum Spanning Tree (MST) for a weighted undirected graph starting from a node, greedily growing the tree node by node.",
    pseudocode: [
      "prim(start):",
      "  visited[start] = true; pushEdgesOf(start) to pq",
      "  while pq is not empty and mst.edges < V - 1:",
      "    {weight, u, v} = pq.pop()",
      "    if not visited[v]: visited[v] = true; add {u, v} to mst; pushEdgesOf(v)"
    ]
  },
  kruskal: {
    id: "kruskal",
    name: "Kruskal's MST Algorithm",
    category: "graphs",
    complexity: { timeBest: "O(E log E)", timeAvg: "O(E log E)", timeWorst: "O(E log E)", space: "O(V + E)" },
    description: "Finds a Minimum Spanning Tree (MST) by sorting all graph edges by weight and adding them one-by-one unless they form a cycle.",
    pseudocode: [
      "kruskal():",
      "  sort edges by weight",
      "  makeSet(v) for each vertex v",
      "  for edge {u, v, weight} in sorted_edges:",
      "    if findSet(u) != findSet(v): unionSets(u, v); add edge to mst"
    ]
  },
  topological: {
    id: "topological",
    name: "Topological Sort (Kahn's)",
    category: "graphs",
    complexity: { timeBest: "O(V + E)", timeAvg: "O(V + E)", timeWorst: "O(V + E)", space: "O(V)" },
    description: "Finds a linear ordering of vertices in a Directed Acyclic Graph (DAG) such that for every directed edge u -> v, u comes before v.",
    pseudocode: [
      "topoSort():",
      "  calculate inDegree for each node",
      "  enqueue nodes with inDegree == 0",
      "  while queue is not empty:",
      "    u = queue.dequeue(); add u to order",
      "    for neighbor in neighbors(u): inDegree[neighbor]--; if inDegree == 0: enqueue(neighbor)"
    ]
  },

  // --- RECURSION ---
  factorial: {
    id: "factorial",
    name: "Factorial Recursion",
    category: "recursion",
    complexity: { timeBest: "O(N)", timeAvg: "O(N)", timeWorst: "O(N)", space: "O(N)" },
    description: "Visualizes the execution stack build-up and winding for computing N! (Factorial).",
    pseudocode: [
      "factorial(n):",
      "  if n <= 1: return 1",
      "  return n * factorial(n - 1)"
    ]
  },
  fibonacci_rec: {
    id: "fibonacci_rec",
    name: "Fibonacci Recursion Tree",
    category: "recursion",
    complexity: { timeBest: "O(2^N)", timeAvg: "O(2^N)", timeWorst: "O(2^N)", space: "O(N)" },
    description: "Visualizes the exponential branching recursion tree created by resolving fib(n) = fib(n-1) + fib(n-2).",
    pseudocode: [
      "fib(n):",
      "  if n <= 1: return n",
      "  return fib(n - 1) + fib(n - 2)"
    ]
  },
  hanoi: {
    id: "hanoi",
    name: "Tower of Hanoi",
    category: "recursion",
    complexity: { timeBest: "O(2^N)", timeAvg: "O(2^N)", timeWorst: "O(2^N)", space: "O(N)" },
    description: "Solves the puzzle of transferring disks from a Source Peg to a Target Peg using an Auxiliary Peg.",
    pseudocode: [
      "hanoi(n, source, target, aux):",
      "  if n == 1: move(source -> target); return",
      "  hanoi(n - 1, source, aux, target)",
      "  move(source -> target)",
      "  hanoi(n - 1, aux, target, source)"
    ]
  },
  nqueens: {
    id: "nqueens",
    name: "N-Queens Backtracking",
    category: "recursion",
    complexity: { timeBest: "O(N!)", timeAvg: "O(N!)", timeWorst: "O(N!)", space: "O(N²)" },
    description: "Places N non-attacking queens on an N×N chessboard, backtracking when conflict constraints are hit.",
    pseudocode: [
      "solveNQueens(row):",
      "  if row == N: return true (success)",
      "  for col from 0 to N - 1:",
      "    if isSafe(row, col):",
      "      placeQueen(row, col)",
      "      if solveNQueens(row + 1) return true",
      "      removeQueen(row, col) (backtrack)",
      "  return false"
    ]
  },

  // --- DYNAMIC PROGRAMMING ---
  knapsack: {
    id: "knapsack",
    name: "0/1 Knapsack",
    category: "dp",
    complexity: { timeBest: "O(N * W)", timeAvg: "O(N * W)", timeWorst: "O(N * W)", space: "O(N * W)" },
    description: "Fills a 2D dynamic programming grid cell-by-cell to compute the maximum value we can pack in weight budget W.",
    pseudocode: [
      "knapsack(weights, values, W):",
      "  dp = 2D grid of size (N+1) x (W+1)",
      "  for i from 1 to N:",
      "    for w from 0 to W:",
      "      if weights[i-1] <= w:",
      "        dp[i][w] = max(values[i-1] + dp[i-1][w-weights[i-1]], dp[i-1][w])",
      "      else: dp[i][w] = dp[i-1][w]"
    ]
  },
  coinchange: {
    id: "coinchange",
    name: "Coin Change (Min Coins)",
    category: "dp",
    complexity: { timeBest: "O(N * A)", timeAvg: "O(N * A)", timeWorst: "O(N * A)", space: "O(A)" },
    description: "Computes the fewest number of coins needed to make up a target amount using a 1D DP lookup table.",
    pseudocode: [
      "coinChange(coins, amount):",
      "  dp = array of size amount+1 filled with infinity; dp[0] = 0",
      "  for coin in coins:",
      "    for i from coin to amount:",
      "      dp[i] = min(dp[i], dp[i - coin] + 1)",
      "  return dp[amount]"
    ]
  },
  lcs: {
    id: "lcs",
    name: "Longest Common Subsequence",
    category: "dp",
    complexity: { timeBest: "O(M * N)", timeAvg: "O(M * N)", timeWorst: "O(M * N)", space: "O(M * N)" },
    description: "Fills a grid to find the longest subsequence common to two strings (e.g. matching characters in diagonal traces).",
    pseudocode: [
      "lcs(S1, S2):",
      "  dp = 2D grid of size (M+1) x (N+1)",
      "  for i from 1 to M:",
      "    for j from 1 to N:",
      "      if S1[i-1] == S2[j-1]: dp[i][j] = dp[i-1][j-1] + 1",
      "      else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])"
    ]
  },
  fibonacci_dp: {
    id: "fibonacci_dp",
    name: "Fibonacci (DP Table)",
    category: "dp",
    complexity: { timeBest: "O(N)", timeAvg: "O(N)", timeWorst: "O(N)", space: "O(N)" },
    description: "Fills a 1D array sequentially from base cases 0 and 1, demonstrating bottom-up tabulation.",
    pseudocode: [
      "fibDP(n):",
      "  dp = array of size n + 1",
      "  dp[0] = 0; dp[1] = 1",
      "  for i from 2 to n:",
      "    dp[i] = dp[i-1] + dp[i-2]",
      "  return dp[n]"
    ]
  },

  // --- TWO POINTER & SLIDING WINDOW ---
  twosum: {
    id: "twosum",
    name: "Two Sum (Sorted Two Pointer)",
    category: "twopointer",
    complexity: { timeBest: "O(1)", timeAvg: "O(N)", timeWorst: "O(N)", space: "O(1)" },
    description: "Uses left and right boundary pointers closing in on each other to find two values summing to a target.",
    pseudocode: [
      "twoSumSorted(arr, target):",
      "  l = 0, r = n - 1",
      "  while l < r:",
      "    sum = arr[l] + arr[r]",
      "    if sum == target: return {l, r}",
      "    else if sum < target: l++",
      "    else: r--"
    ]
  },
  slidingwindow: {
    id: "slidingwindow",
    name: "Max Sliding Window Subarray",
    category: "twopointer",
    complexity: { timeBest: "O(N)", timeAvg: "O(N)", timeWorst: "O(N)", space: "O(K)" },
    description: "Maintains a sliding boundary of width K across the array, tracking local metrics (like dynamic subarray sums).",
    pseudocode: [
      "slidingWindowMaxSum(arr, k):",
      "  currentSum = sum of first k elements",
      "  maxSum = currentSum",
      "  for i from k to n - 1:",
      "    currentSum = currentSum + arr[i] - arr[i - k]",
      "    maxSum = max(maxSum, currentSum)",
      "  return maxSum"
    ]
  }
};
