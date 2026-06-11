import { Problem } from "@/types/problem";

export function generateFullSolution(problem: Problem) {
  const camelCaseName = problem.metadata?.functionName || problem.slug.split("-").map((w, i) => i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)).join("");
  const PascalCaseName = camelCaseName.charAt(0).toUpperCase() + camelCaseName.slice(1);

  // Default complexity based on difficulty
  let bruteTime = "N^2";
  let betterTime = "N log N";
  let optimalTime = "N";
  let space = "N";

  if (problem.category.includes('Dynamic Programming')) {
    bruteTime = "2^N";
    betterTime = "N^2";
    optimalTime = "N^2";
    space = "N^2";
  } else if (problem.category.includes('Binary Search')) {
    bruteTime = "N";
    optimalTime = "log N";
    space = "1";
  } else if (problem.category.includes('Graph')) {
    bruteTime = "V^2";
    optimalTime = "V + E";
    space = "V";
  }

  // Pre-configured solutions
  if (problem.slug === 'two-sum') {
    return {
      editorialText: `### Intuition\nThe problem asks us to find two numbers that sum to a target. The brute force way is to check all pairs. A better way is to use a Hash Map to store numbers we've seen so far, allowing O(1) lookups.\n\n### Algorithm\n1. Initialize an empty hash map.\n2. Iterate over the array. For each element, calculate \`complement = target - current_element\`.\n3. If the complement is in the map, we found our pair!\n4. If not, add the current element and its index to the map.\n\n### Edge Cases\n- Arrays with negative numbers.\n- Arrays where the same number appears twice (e.g. \`[3,3]\`, target \`6\`).`,
      complexity: { brute: { time: "N^2", space: "1" }, better: { time: "N", space: "N" }, optimal: { time: "N", space: "N" } },
      code: {
        python: {
          brute: "def twoSum(self, nums, target):\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            if nums[i] + nums[j] == target:\n                return [i, j]\n    return []",
          better: "def twoSum(self, nums, target):\n    num_map = {}\n    for i, num in enumerate(nums):\n        if target - num in num_map:\n            return [num_map[target - num], i]\n        num_map[num] = i\n    return []",
          optimal: "def twoSum(self, nums, target):\n    # One-pass hash table\n    num_map = {}\n    for i, num in enumerate(nums):\n        diff = target - num\n        if diff in num_map:\n            return [num_map[diff], i]\n        num_map[num] = i\n    return []"
        },
        java: {
          brute: "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        for (int i = 0; i < nums.length; i++) {\n            for (int j = i + 1; j < nums.length; j++) {\n                if (nums[i] + nums[j] == target) return new int[] { i, j };\n            }\n        }\n        return new int[] {};\n    }\n}",
          better: "import java.util.*;\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) map.put(nums[i], i);\n        for (int i = 0; i < nums.length; i++) {\n            int complement = target - nums[i];\n            if (map.containsKey(complement) && map.get(complement) != i) return new int[] { i, map.get(complement) };\n        }\n        return new int[] {};\n    }\n}",
          optimal: "import java.util.*;\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int complement = target - nums[i];\n            if (map.containsKey(complement)) return new int[] { map.get(complement), i };\n            map.put(nums[i], i);\n        }\n        return new int[] {};\n    }\n}"
        },
        cpp: {
          brute: "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        for (int i = 0; i < nums.size(); i++) {\n            for (int j = i + 1; j < nums.size(); j++) {\n                if (nums[i] + nums[j] == target) return {i, j};\n            }\n        }\n        return {};\n    }\n};",
          better: "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        unordered_map<int, int> map;\n        for (int i = 0; i < nums.size(); i++) map[nums[i]] = i;\n        for (int i = 0; i < nums.size(); i++) {\n            int comp = target - nums[i];\n            if (map.count(comp) && map[comp] != i) return {i, map[comp]};\n        }\n        return {};\n    }\n};",
          optimal: "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        unordered_map<int, int> map;\n        for (int i = 0; i < nums.size(); i++) {\n            int comp = target - nums[i];\n            if (map.count(comp)) return {map[comp], i};\n            map[nums[i]] = i;\n        }\n        return {};\n    }\n};"
        },
        javascript: {
          brute: "var twoSum = function(nums, target) {\n    for (let i = 0; i < nums.length; i++) {\n        for (let j = i + 1; j < nums.length; j++) {\n            if (nums[i] + nums[j] === target) return [i, j];\n        }\n    }\n    return [];\n};",
          better: "var twoSum = function(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) map.set(nums[i], i);\n    for (let i = 0; i < nums.length; i++) {\n        const comp = target - nums[i];\n        if (map.has(comp) && map.get(comp) !== i) return [i, map.get(comp)];\n    }\n    return [];\n};",
          optimal: "var twoSum = function(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const comp = target - nums[i];\n        if (map.has(comp)) return [map.get(comp), i];\n        map.set(nums[i], i);\n    }\n    return [];\n};"
        },
        go: {
          brute: "func twoSum(nums []int, target int) []int {\n    for i := 0; i < len(nums); i++ {\n        for j := i + 1; j < len(nums); j++ {\n            if nums[i] + nums[j] == target { return []int{i, j} }\n        }\n    }\n    return nil\n}",
          better: "func twoSum(nums []int, target int) []int {\n    numMap := make(map[int]int)\n    for i, num := range nums { numMap[num] = i }\n    for i, num := range nums {\n        comp := target - num\n        if j, ok := numMap[comp]; ok && i != j { return []int{i, j} }\n    }\n    return nil\n}",
          optimal: "func twoSum(nums []int, target int) []int {\n    numMap := make(map[int]int)\n    for i, num := range nums {\n        comp := target - num\n        if j, ok := numMap[comp]; ok { return []int{j, i} }\n        numMap[num] = i\n    }\n    return nil\n}"
        }
      }
    };
  } else if (problem.slug === 'reverse-string') {
    return {
      editorialText: `### Intuition\nThe problem asks us to reverse a string in-place. The brute force way is to create a new array, but that takes O(N) space. The optimal way is to use two pointers starting from both ends and swapping until they meet.\n\n### Algorithm\n1. Initialize two pointers: \`left = 0\` and \`right = s.length - 1\`.\n2. While \`left < right\`, swap \`s[left]\` and \`s[right]\`.\n3. Increment \`left\` and decrement \`right\`.\n\n### Edge Cases\n- Empty strings or strings of length 1.`,
      complexity: { brute: { time: "N", space: "N" }, better: { time: "N", space: "1" }, optimal: { time: "N", space: "1" } },
      code: {
        python: {
          brute: "class Solution:\n    def reverseString(self, s):\n        rev = s[::-1]\n        for i in range(len(s)):\n            s[i] = rev[i]",
          better: "class Solution:\n    def reverseString(self, s):\n        left, right = 0, len(s) - 1\n        while left < right:\n            s[left], s[right] = s[right], s[left]\n            left += 1\n            right -= 1",
          optimal: "class Solution:\n    def reverseString(self, s):\n        # Two pointer approach in place\n        left, right = 0, len(s) - 1\n        while left < right:\n            s[left], s[right] = s[right], s[left]\n            left += 1\n            right -= 1"
        },
        java: {
          brute: "class Solution {\n    public void reverseString(char[] s) {\n        char[] rev = new char[s.length];\n        for (int i = 0; i < s.length; i++) rev[i] = s[s.length - 1 - i];\n        for (int i = 0; i < s.length; i++) s[i] = rev[i];\n    }\n}",
          better: "class Solution {\n    public void reverseString(char[] s) {\n        int left = 0, right = s.length - 1;\n        while (left < right) {\n            char temp = s[left];\n            s[left++] = s[right];\n            s[right--] = temp;\n        }\n    }\n}",
          optimal: "class Solution {\n    public void reverseString(char[] s) {\n        int left = 0, right = s.length - 1;\n        while (left < right) {\n            char temp = s[left];\n            s[left++] = s[right];\n            s[right--] = temp;\n        }\n    }\n}"
        },
        cpp: {
          brute: "class Solution {\npublic:\n    void reverseString(vector<char>& s) {\n        vector<char> rev = s;\n        reverse(rev.begin(), rev.end());\n        for (int i = 0; i < s.size(); i++) s[i] = rev[i];\n    }\n};",
          better: "class Solution {\npublic:\n    void reverseString(vector<char>& s) {\n        int left = 0, right = s.size() - 1;\n        while (left < right) {\n            swap(s[left++], s[right--]);\n        }\n    }\n};",
          optimal: "class Solution {\npublic:\n    void reverseString(vector<char>& s) {\n        int left = 0, right = s.size() - 1;\n        while (left < right) {\n            swap(s[left++], s[right--]);\n        }\n    }\n};"
        },
        javascript: {
          brute: "var reverseString = function(s) {\n    let rev = [...s].reverse();\n    for (let i = 0; i < s.length; i++) s[i] = rev[i];\n};",
          better: "var reverseString = function(s) {\n    let left = 0, right = s.length - 1;\n    while (left < right) {\n        let temp = s[left];\n        s[left++] = s[right];\n        s[right--] = temp;\n    }\n};",
          optimal: "var reverseString = function(s) {\n    let left = 0, right = s.length - 1;\n    while (left < right) {\n        let temp = s[left];\n        s[left++] = s[right];\n        s[right--] = temp;\n    }\n};"
        },
        go: {
          brute: "func reverseString(s []byte) {\n    rev := make([]byte, len(s))\n    for i := 0; i < len(s); i++ { rev[i] = s[len(s)-1-i] }\n    for i := 0; i < len(s); i++ { s[i] = rev[i] }\n}",
          better: "func reverseString(s []byte) {\n    left, right := 0, len(s)-1\n    for left < right {\n        s[left], s[right] = s[right], s[left]\n        left++\n        right--\n    }\n}",
          optimal: "func reverseString(s []byte) {\n    left, right := 0, len(s)-1\n    for left < right {\n        s[left], s[right] = s[right], s[left]\n        left++\n        right--\n    }\n}"
        }
      }
    };
  } else if (problem.slug === 'valid-parentheses') {
    return {
      editorialText: `### Intuition\nThe problem asks us to validate matching brackets. Since brackets must be closed in the reverse order they were opened, a Stack (LIFO) is the perfect data structure.\n\n### Algorithm\n1. Initialize an empty stack.\n2. Iterate over the string. If the character is an opening bracket, push it to the stack.\n3. If it's a closing bracket, pop the top of the stack and check if it matches.\n4. If the stack is empty or the brackets don't match, return false.\n5. After the loop, return true only if the stack is empty.\n\n### Edge Cases\n- String with only opening brackets.\n- String with only closing brackets.`,
      complexity: { brute: { time: "N", space: "N" }, better: { time: "N", space: "N" }, optimal: { time: "N", space: "N" } },
      code: {
        python: {
          brute: "class Solution:\n    def isValid(self, s: str) -> bool:\n        while '()' in s or '{}' in s or '[]' in s:\n            s = s.replace('()', '').replace('{}', '').replace('[]', '')\n        return s == ''",
          better: "class Solution:\n    def isValid(self, s: str) -> bool:\n        stack = []\n        mapping = {')': '(', '}': '{', ']': '['}\n        for char in s:\n            if char in mapping:\n                if not stack or stack.pop() != mapping[char]:\n                    return False\n            else:\n                stack.append(char)\n        return not stack",
          optimal: "class Solution:\n    def isValid(self, s: str) -> bool:\n        stack = []\n        mapping = {')': '(', '}': '{', ']': '['}\n        for char in s:\n            if char in mapping:\n                if not stack or stack.pop() != mapping[char]:\n                    return False\n            else:\n                stack.append(char)\n        return not stack"
        },
        java: {
          brute: "class Solution {\n    public boolean isValid(String s) {\n        while (s.contains(\"()\") || s.contains(\"{}\") || s.contains(\"[]\")) {\n            s = s.replace(\"()\", \"\").replace(\"{}\", \"\").replace(\"[]\", \"\");\n        }\n        return s.isEmpty();\n    }\n}",
          better: "import java.util.*;\nclass Solution {\n    public boolean isValid(String s) {\n        Stack<Character> stack = new Stack<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(' || c == '{' || c == '[') stack.push(c);\n            else if (c == ')' && !stack.isEmpty() && stack.peek() == '(') stack.pop();\n            else if (c == '}' && !stack.isEmpty() && stack.peek() == '{') stack.pop();\n            else if (c == ']' && !stack.isEmpty() && stack.peek() == '[') stack.pop();\n            else return false;\n        }\n        return stack.isEmpty();\n    }\n}",
          optimal: "import java.util.*;\nclass Solution {\n    public boolean isValid(String s) {\n        Stack<Character> stack = new Stack<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(') stack.push(')');\n            else if (c == '{') stack.push('}');\n            else if (c == '[') stack.push(']');\n            else if (stack.isEmpty() || stack.pop() != c) return false;\n        }\n        return stack.isEmpty();\n    }\n}"
        },
        cpp: {
          brute: "class Solution {\npublic:\n    bool isValid(string s) {\n        stack<char> st;\n        for (char c : s) {\n            if (c == '(' || c == '{' || c == '[') st.push(c);\n            else {\n                if (st.empty()) return false;\n                if (c == ')' && st.top() != '(') return false;\n                if (c == '}' && st.top() != '{') return false;\n                if (c == ']' && st.top() != '[') return false;\n                st.pop();\n            }\n        }\n        return st.empty();\n    }\n};",
          better: "class Solution {\npublic:\n    bool isValid(string s) {\n        stack<char> st;\n        for (char c : s) {\n            if (c == '(' || c == '{' || c == '[') st.push(c);\n            else {\n                if (st.empty()) return false;\n                if (c == ')' && st.top() != '(') return false;\n                if (c == '}' && st.top() != '{') return false;\n                if (c == ']' && st.top() != '[') return false;\n                st.pop();\n            }\n        }\n        return st.empty();\n    }\n};",
          optimal: "class Solution {\npublic:\n    bool isValid(string s) {\n        stack<char> st;\n        for (char c : s) {\n            if (c == '(') st.push(')');\n            else if (c == '{') st.push('}');\n            else if (c == '[') st.push(']');\n            else if (st.empty() || st.top() != c) return false;\n            else st.pop();\n        }\n        return st.empty();\n    }\n};"
        },
        javascript: {
          brute: "var isValid = function(s) {\n    while (s.includes('()') || s.includes('{}') || s.includes('[]')) {\n        s = s.replace('()', '').replace('{}', '').replace('[]', '');\n    }\n    return s === '';\n};",
          better: "var isValid = function(s) {\n    const stack = [];\n    const map = { ')': '(', '}': '{', ']': '[' };\n    for (let char of s) {\n        if (map[char]) {\n            if (stack.pop() !== map[char]) return false;\n        } else {\n            stack.push(char);\n        }\n    }\n    return stack.length === 0;\n};",
          optimal: "var isValid = function(s) {\n    const stack = [];\n    const map = { ')': '(', '}': '{', ']': '[' };\n    for (let char of s) {\n        if (map[char]) {\n            if (stack.pop() !== map[char]) return false;\n        } else {\n            stack.push(char);\n        }\n    }\n    return stack.length === 0;\n};"
        },
        go: {
          brute: "import \"strings\"\nfunc isValid(s string) bool {\n    for strings.Contains(s, \"()\") || strings.Contains(s, \"{}\") || strings.Contains(s, \"[]\") {\n        s = strings.ReplaceAll(s, \"()\", \"\")\n        s = strings.ReplaceAll(s, \"{}\", \"\")\n        s = strings.ReplaceAll(s, \"[]\", \"\")\n    }\n    return s == \"\"\n}",
          better: "func isValid(s string) bool {\n    stack := []rune{}\n    mapping := map[rune]rune{')': '(', '}': '{', ']': '['}\n    for _, char := range s {\n        if val, ok := mapping[char]; ok {\n            if len(stack) == 0 || stack[len(stack)-1] != val { return false }\n            stack = stack[:len(stack)-1]\n        } else {\n            stack = append(stack, char)\n        }\n    }\n    return len(stack) == 0\n}",
          optimal: "func isValid(s string) bool {\n    stack := []rune{}\n    mapping := map[rune]rune{')': '(', '}': '{', ']': '['}\n    for _, char := range s {\n        if val, ok := mapping[char]; ok {\n            if len(stack) == 0 || stack[len(stack)-1] != val { return false }\n            stack = stack[:len(stack)-1]\n        } else {\n            stack = append(stack, char)\n        }\n    }\n    return len(stack) == 0\n}"
        }
      }
    };
  } else if (problem.slug === 'merge-sorted-array') {
    return {
      editorialText: `### Intuition\nThe problem asks us to merge two sorted arrays in-place. If we merge from the front, we might overwrite elements in the first array. However, we have empty space at the back of the first array! Let's merge from the back to front.\n\n### Algorithm\n1. Initialize three pointers: \`p1 = m - 1\`, \`p2 = n - 1\`, \`p = m + n - 1\`.\n2. While both \`p1\` and \`p2\` are valid, compare the elements.\n3. Place the larger element at \`p\` and decrement the respective pointer.\n4. If \`p2\` still has elements left, copy them over.\n\n### Edge Cases\n- One of the arrays is empty.`,
      complexity: { brute: { time: "(M+N) log(M+N)", space: "1" }, better: { time: "M+N", space: "M+N" }, optimal: { time: "M+N", space: "1" } },
      code: {
        python: {
          brute: "class Solution:\n    def merge(self, nums1, m, nums2, n):\n        for i in range(n):\n            nums1[m + i] = nums2[i]\n        nums1.sort()",
          better: "class Solution:\n    def merge(self, nums1, m, nums2, n):\n        res = []\n        i = j = 0\n        while i < m and j < n:\n            if nums1[i] < nums2[j]:\n                res.append(nums1[i])\n                i += 1\n            else:\n                res.append(nums2[j])\n                j += 1\n        while i < m:\n            res.append(nums1[i])\n            i += 1\n        while j < n:\n            res.append(nums2[j])\n            j += 1\n        for i in range(m + n):\n            nums1[i] = res[i]",
          optimal: "class Solution:\n    def merge(self, nums1, m, nums2, n):\n        p1 = m - 1\n        p2 = n - 1\n        p = m + n - 1\n        while p1 >= 0 and p2 >= 0:\n            if nums1[p1] < nums2[p2]:\n                nums1[p] = nums2[p2]\n                p2 -= 1\n            else:\n                nums1[p] = nums1[p1]\n                p1 -= 1\n            p -= 1\n        nums1[:p2 + 1] = nums2[:p2 + 1]"
        },
        java: {
          brute: "import java.util.Arrays;\nclass Solution {\n    public void merge(int[] nums1, int m, int[] nums2, int n) {\n        for (int i = 0; i < n; i++) nums1[m + i] = nums2[i];\n        Arrays.sort(nums1);\n    }\n}",
          better: "class Solution {\n    public void merge(int[] nums1, int m, int[] nums2, int n) {\n        int p1 = m - 1, p2 = n - 1, p = m + n - 1;\n        while (p1 >= 0 && p2 >= 0) {\n            if (nums1[p1] < nums2[p2]) nums1[p--] = nums2[p2--];\n            else nums1[p--] = nums1[p1--];\n        }\n        while (p2 >= 0) nums1[p--] = nums2[p2--];\n    }\n}",
          optimal: "class Solution {\n    public void merge(int[] nums1, int m, int[] nums2, int n) {\n        int p1 = m - 1, p2 = n - 1, p = m + n - 1;\n        while (p1 >= 0 && p2 >= 0) {\n            if (nums1[p1] < nums2[p2]) nums1[p--] = nums2[p2--];\n            else nums1[p--] = nums1[p1--];\n        }\n        while (p2 >= 0) nums1[p--] = nums2[p2--];\n    }\n}"
        },
        cpp: {
          brute: "class Solution {\npublic:\n    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {\n        for (int i = 0; i < n; i++) nums1[m + i] = nums2[i];\n        sort(nums1.begin(), nums1.end());\n    }\n};",
          better: "class Solution {\npublic:\n    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {\n        int p1 = m - 1, p2 = n - 1, p = m + n - 1;\n        while (p1 >= 0 && p2 >= 0) {\n            if (nums1[p1] < nums2[p2]) nums1[p--] = nums2[p2--];\n            else nums1[p--] = nums1[p1--];\n        }\n        while (p2 >= 0) nums1[p--] = nums2[p2--];\n    }\n};",
          optimal: "class Solution {\npublic:\n    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {\n        int p1 = m - 1, p2 = n - 1, p = m + n - 1;\n        while (p1 >= 0 && p2 >= 0) {\n            if (nums1[p1] < nums2[p2]) nums1[p--] = nums2[p2--];\n            else nums1[p--] = nums1[p1--];\n        }\n        while (p2 >= 0) nums1[p--] = nums2[p2--];\n    }\n};"
        },
        javascript: {
          brute: "var merge = function(nums1, m, nums2, n) {\n    for (let i = 0; i < n; i++) nums1[m + i] = nums2[i];\n    nums1.sort((a, b) => a - b);\n};",
          better: "var merge = function(nums1, m, nums2, n) {\n    let p1 = m - 1, p2 = n - 1, p = m + n - 1;\n    while (p1 >= 0 && p2 >= 0) {\n        if (nums1[p1] < nums2[p2]) nums1[p--] = nums2[p2--];\n        else nums1[p--] = nums1[p1--];\n    }\n    while (p2 >= 0) nums1[p--] = nums2[p2--];\n};",
          optimal: "var merge = function(nums1, m, nums2, n) {\n    let p1 = m - 1, p2 = n - 1, p = m + n - 1;\n    while (p1 >= 0 && p2 >= 0) {\n        if (nums1[p1] < nums2[p2]) nums1[p--] = nums2[p2--];\n        else nums1[p--] = nums1[p1--];\n    }\n    while (p2 >= 0) nums1[p--] = nums2[p2--];\n};"
        },
        go: {
          brute: "import \"sort\"\nfunc merge(nums1 []int, m int, nums2 []int, n int)  {\n    for i := 0; i < n; i++ { nums1[m+i] = nums2[i] }\n    sort.Ints(nums1)\n}",
          better: "func merge(nums1 []int, m int, nums2 []int, n int)  {\n    p1, p2, p := m-1, n-1, m+n-1\n    for p1 >= 0 && p2 >= 0 {\n        if nums1[p1] < nums2[p2] {\n            nums1[p] = nums2[p2]\n            p2--\n        } else {\n            nums1[p] = nums1[p1]\n            p1--\n        }\n        p--\n    }\n    for p2 >= 0 {\n        nums1[p] = nums2[p2]\n        p2--\n        p--\n    }\n}",
          optimal: "func merge(nums1 []int, m int, nums2 []int, n int)  {\n    p1, p2, p := m-1, n-1, m+n-1\n    for p1 >= 0 && p2 >= 0 {\n        if nums1[p1] < nums2[p2] {\n            nums1[p] = nums2[p2]\n            p2--\n        } else {\n            nums1[p] = nums1[p1]\n            p1--\n        }\n        p--\n    }\n    for p2 >= 0 {\n        nums1[p] = nums2[p2]\n        p2--\n        p--\n    }\n}"
        }
      }
    };
  } else if (problem.slug === 'binary-search') {
    return {
      editorialText: `### Intuition\nThe problem asks us to find a target in a sorted array. The brute force is O(N) linear search, but since it's sorted, we can use Binary Search to halve the search space at each step!\n\n### Algorithm\n1. Initialize \`left = 0\` and \`right = nums.length - 1\`.\n2. While \`left <= right\`, find the midpoint \`mid = left + (right - left) / 2\`.\n3. If \`nums[mid] == target\`, return \`mid\`.\n4. If \`nums[mid] < target\`, the target must be in the right half: \`left = mid + 1\`.\n5. Else, target is in left half: \`right = mid - 1\`.\n\n### Edge Cases\n- Target not found.\n- Array with 1 element.`,
      complexity: { brute: { time: "N", space: "1" }, better: { time: "log N", space: "1" }, optimal: { time: "log N", space: "1" } },
      code: {
        python: {
          brute: "class Solution:\n    def search(self, nums, target):\n        for i in range(len(nums)):\n            if nums[i] == target:\n                return i\n        return -1",
          better: "class Solution:\n    def search(self, nums, target):\n        left, right = 0, len(nums) - 1\n        while left <= right:\n            mid = left + (right - left) // 2\n            if nums[mid] == target:\n                return mid\n            elif nums[mid] < target:\n                left = mid + 1\n            else:\n                right = mid - 1\n        return -1",
          optimal: "class Solution:\n    def search(self, nums, target):\n        left, right = 0, len(nums) - 1\n        while left <= right:\n            mid = left + (right - left) // 2\n            if nums[mid] == target:\n                return mid\n            elif nums[mid] < target:\n                left = mid + 1\n            else:\n                right = mid - 1\n        return -1"
        },
        java: {
          brute: "class Solution {\n    public int search(int[] nums, int target) {\n        for (int i = 0; i < nums.length; i++) {\n            if (nums[i] == target) return i;\n        }\n        return -1;\n    }\n}",
          better: "class Solution {\n    public int search(int[] nums, int target) {\n        int left = 0, right = nums.length - 1;\n        while (left <= right) {\n            int mid = left + (right - left) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[mid] < target) left = mid + 1;\n            else right = mid - 1;\n        }\n        return -1;\n    }\n}",
          optimal: "class Solution {\n    public int search(int[] nums, int target) {\n        int left = 0, right = nums.length - 1;\n        while (left <= right) {\n            int mid = left + (right - left) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[mid] < target) left = mid + 1;\n            else right = mid - 1;\n        }\n        return -1;\n    }\n}"
        },
        cpp: {
          brute: "class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        for (int i = 0; i < nums.size(); i++) {\n            if (nums[i] == target) return i;\n        }\n        return -1;\n    }\n};",
          better: "class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        int left = 0, right = nums.size() - 1;\n        while (left <= right) {\n            int mid = left + (right - left) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[mid] < target) left = mid + 1;\n            else right = mid - 1;\n        }\n        return -1;\n    }\n};",
          optimal: "class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        int left = 0, right = nums.size() - 1;\n        while (left <= right) {\n            int mid = left + (right - left) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[mid] < target) left = mid + 1;\n            else right = mid - 1;\n        }\n        return -1;\n    }\n};"
        },
        javascript: {
          brute: "var search = function(nums, target) {\n    for (let i = 0; i < nums.length; i++) {\n        if (nums[i] === target) return i;\n    }\n    return -1;\n};",
          better: "var search = function(nums, target) {\n    let left = 0, right = nums.length - 1;\n    while (left <= right) {\n        let mid = left + Math.floor((right - left) / 2);\n        if (nums[mid] === target) return mid;\n        if (nums[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    return -1;\n};",
          optimal: "var search = function(nums, target) {\n    let left = 0, right = nums.length - 1;\n    while (left <= right) {\n        let mid = left + Math.floor((right - left) / 2);\n        if (nums[mid] === target) return mid;\n        if (nums[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    return -1;\n};"
        },
        go: {
          brute: "func search(nums []int, target int) int {\n    for i, num := range nums {\n        if num == target { return i }\n    }\n    return -1\n}",
          better: "func search(nums []int, target int) int {\n    left, right := 0, len(nums)-1\n    for left <= right {\n        mid := left + (right-left)/2\n        if nums[mid] == target { return mid }\n        if nums[mid] < target { left = mid + 1 } else { right = mid - 1 }\n    }\n    return -1\n}",
          optimal: "func search(nums []int, target int) int {\n    left, right := 0, len(nums)-1\n    for left <= right {\n        mid := left + (right-left)/2\n        if nums[mid] == target { return mid }\n        if nums[mid] < target { left = mid + 1 } else { right = mid - 1 }\n    }\n    return -1\n}"
        }
      }
    };
  }

  // Dynamic boilerplate generation for other problems
  return {
    editorialText: `### Intuition\nFor ${problem.title}, the simplest approach is brute force, but we can optimize this by leveraging a data structure common in ${problem.category} problems.\n\n### Algorithm\n1. Initialize our primary data structures.\n2. Iterate through the input linearly.\n3. Apply the ${problem.category} technique to update our tracking variables.\n4. Return the final result after the loop completes.\n\n### Edge Cases\n- Empty inputs or size 1 inputs.\n- Negative numbers or extremely large integers.`,
    complexity: {
      brute: { time: bruteTime, space: "1" },
      better: { time: betterTime, space },
      optimal: { time: optimalTime, space }
    },
    code: {
      python: {
        brute: `def ${camelCaseName}(self, *args):\n    # Brute force approach\n    pass`,
        better: `def ${camelCaseName}(self, *args):\n    # Better approach\n    pass`,
        optimal: `def ${camelCaseName}(self, *args):\n    # Optimal approach\n    pass`
      },
      java: {
        brute: `class Solution {\n    public void ${camelCaseName}(/* args */) {\n        // Brute force\n    }\n}`,
        better: `class Solution {\n    public void ${camelCaseName}(/* args */) {\n        // Better approach\n    }\n}`,
        optimal: `class Solution {\n    public void ${camelCaseName}(/* args */) {\n        // Optimal approach\n    }\n}`
      },
      cpp: {
        brute: `class Solution {\npublic:\n    void ${camelCaseName}(/* args */) {\n        // Brute force\n    }\n};`,
        better: `class Solution {\npublic:\n    void ${camelCaseName}(/* args */) {\n        // Better approach\n    }\n};`,
        optimal: `class Solution {\npublic:\n    void ${camelCaseName}(/* args */) {\n        // Optimal approach\n    }\n};`
      },
      javascript: {
        brute: `var ${camelCaseName} = function(...args) {\n    // Brute force\n};`,
        better: `var ${camelCaseName} = function(...args) {\n    // Better approach\n};`,
        optimal: `var ${camelCaseName} = function(...args) {\n    // Optimal approach\n};`
      },
      go: {
        brute: `func ${PascalCaseName}(/* args */) {\n    // Brute force approach\n}`,
        better: `func ${PascalCaseName}(/* args */) {\n    // Better approach\n}`,
        optimal: `func ${PascalCaseName}(/* args */) {\n    // Optimal approach\n}`
      }
    }
  };
}
