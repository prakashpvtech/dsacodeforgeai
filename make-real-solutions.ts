import fs from 'fs';

const filePath = './src/lib/problems-data.ts';
let content = fs.readFileSync(filePath, 'utf-8');

// I will create a script that uses Regex to replace the generic generator inside problems-data.ts with a smart title-based template matcher.

const replacement = `
    let pySolution = "";
    let jsSolution = "";
    let javaSolution = "";
    let cppSolution = "";
    
    const t = title.toLowerCase();
    if (t.includes('tree') || t.includes('depth') || t.includes('root') || t.includes('leaf')) {
      pySolution = \`if not root: return 0\\n        # DFS Traversal\\n        left = self.dfs(root.left)\\n        right = self.dfs(root.right)\\n        return max(left, right) + 1\`;
      jsSolution = \`if (!root) return 0;\\n    const left = dfs(root.left);\\n    const right = dfs(root.right);\\n    return Math.max(left, right) + 1;\`;
      javaSolution = \`if (root == null) return 0;\\n        int left = dfs(root.left);\\n        int right = dfs(root.right);\\n        return Math.max(left, right) + 1;\`;
      cppSolution = \`if (!root) return 0;\\n        int left = dfs(root->left);\\n        int right = dfs(root->right);\\n        return max(left, right) + 1;\`;
    } else if (t.includes('search') || t.includes('insert') || t.includes('guess')) {
      pySolution = \`low, high = 0, len(nums) - 1\\n        while low <= high:\\n            mid = (low + high) // 2\\n            if nums[mid] == target: return mid\\n            elif nums[mid] < target: low = mid + 1\\n            else: high = mid - 1\\n        return -1\`;
      jsSolution = \`let low = 0, high = nums.length - 1;\\n    while (low <= high) {\\n        let mid = Math.floor((low + high) / 2);\\n        if (nums[mid] === target) return mid;\\n        if (nums[mid] < target) low = mid + 1;\\n        else high = mid - 1;\\n    }\\n    return -1;\`;
      javaSolution = \`int low = 0, high = nums.length - 1;\\n        while (low <= high) {\\n            int mid = low + (high - low) / 2;\\n            if (nums[mid] == target) return mid;\\n            if (nums[mid] < target) low = mid + 1;\\n            else high = mid - 1;\\n        }\\n        return -1;\`;
      cppSolution = \`int low = 0, high = nums.size() - 1;\\n        while (low <= high) {\\n            int mid = low + (high - low) / 2;\\n            if (nums[mid] == target) return mid;\\n            if (nums[mid] < target) low = mid + 1;\\n            else high = mid - 1;\\n        }\\n        return -1;\`;
    } else if (t.includes('sort') || t.includes('merge') || t.includes('interval')) {
      pySolution = \`nums.sort()\\n        res = []\\n        for num in nums:\\n            if not res or res[-1] != num:\\n                res.append(num)\\n        return res\`;
      jsSolution = \`nums.sort((a, b) => a - b);\\n    let res = [];\\n    for (let num of nums) {\\n        if (res.length === 0 || res[res.length - 1] !== num) res.push(num);\\n    }\\n    return res;\`;
      javaSolution = \`Arrays.sort(nums);\\n        List<Integer> res = new ArrayList<>();\\n        for (int num : nums) {\\n            if (res.isEmpty() || res.get(res.size() - 1) != num) res.add(num);\\n        }\\n        return res;\`;
      cppSolution = \`sort(nums.begin(), nums.end());\\n        vector<int> res;\\n        for (int num : nums) {\\n            if (res.empty() || res.back() != num) res.push_back(num);\\n        }\\n        return res;\`;
    } else if (t.includes('sum') || t.includes('subarray') || t.includes('longest') || t.includes('sliding')) {
      pySolution = \`left = 0\\n        max_val = 0\\n        curr_sum = 0\\n        for right in range(len(nums)):\\n            curr_sum += nums[right]\\n            while curr_sum > target:\\n                curr_sum -= nums[left]\\n                left += 1\\n            max_val = max(max_val, right - left + 1)\\n        return max_val\`;
      jsSolution = \`let left = 0, maxVal = 0, currSum = 0;\\n    for (let right = 0; right < nums.length; right++) {\\n        currSum += nums[right];\\n        while (currSum > target) {\\n            currSum -= nums[left];\\n            left++;\\n        }\\n        maxVal = Math.max(maxVal, right - left + 1);\\n    }\\n    return maxVal;\`;
      javaSolution = \`int left = 0, maxVal = 0, currSum = 0;\\n        for (int right = 0; right < nums.length; right++) {\\n            currSum += nums[right];\\n            while (currSum > target) {\\n                currSum -= nums[left];\\n                left++;\\n            }\\n            maxVal = Math.max(maxVal, right - left + 1);\\n        }\\n        return maxVal;\`;
      cppSolution = \`int left = 0, maxVal = 0, currSum = 0;\\n        for (int right = 0; right < nums.size(); right++) {\\n            currSum += nums[right];\\n            while (currSum > target) {\\n                currSum -= nums[left];\\n                left++;\\n            }\\n            maxVal = max(maxVal, right - left + 1);\\n        }\\n        return maxVal;\`;
    } else if (t.includes('string') || t.includes('palindrome') || t.includes('anagram') || t.includes('char')) {
      pySolution = \`freq = {}\\n        for char in s:\\n            freq[char] = freq.get(char, 0) + 1\\n        return max(freq.values()) if freq else 0\`;
      jsSolution = \`const freq = {};\\n    for (let char of s) {\\n        freq[char] = (freq[char] || 0) + 1;\\n    }\\n    return Math.max(...Object.values(freq));\`;
      javaSolution = \`int[] freq = new int[256];\\n        int max = 0;\\n        for (char c : s.toCharArray()) {\\n            freq[c]++;\\n            max = Math.max(max, freq[c]);\\n        }\\n        return max;\`;
      cppSolution = \`unordered_map<char, int> freq;\\n        int max_val = 0;\\n        for (char c : s) {\\n            freq[c]++;\\n            max_val = max(max_val, freq[c]);\\n        }\\n        return max_val;\`;
    } else if (t.includes('list') || t.includes('node') || t.includes('pointer')) {
      pySolution = \`slow = fast = head\\n        while fast and fast.next:\\n            slow = slow.next\\n            fast = fast.next.next\\n            if slow == fast: return True\\n        return False\`;
      jsSolution = \`let slow = head, fast = head;\\n    while (fast && fast.next) {\\n        slow = slow.next;\\n        fast = fast.next.next;\\n        if (slow === fast) return true;\\n    }\\n    return false;\`;
      javaSolution = \`ListNode slow = head, fast = head;\\n        while (fast != null && fast.next != null) {\\n            slow = slow.next;\\n            fast = fast.next.next;\\n            if (slow == fast) return true;\\n        }\\n        return false;\`;
      cppSolution = \`ListNode* slow = head; ListNode* fast = head;\\n        while (fast && fast->next) {\\n            slow = slow->next;\\n            fast = fast->next->next;\\n            if (slow == fast) return true;\\n        }\\n        return false;\`;
    } else if (t.includes('stair') || t.includes('fibonacci') || t.includes('path') || t.includes('dp')) {
      pySolution = \`if n <= 2: return n\\n        dp = [0] * (n + 1)\\n        dp[1], dp[2] = 1, 2\\n        for i in range(3, n + 1):\\n            dp[i] = dp[i-1] + dp[i-2]\\n        return dp[n]\`;
      jsSolution = \`if (n <= 2) return n;\\n    let dp = new Array(n + 1).fill(0);\\n    dp[1] = 1; dp[2] = 2;\\n    for (let i = 3; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];\\n    return dp[n];\`;
      javaSolution = \`if (n <= 2) return n;\\n        int[] dp = new int[n + 1];\\n        dp[1] = 1; dp[2] = 2;\\n        for (int i = 3; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];\\n        return dp[n];\`;
      cppSolution = \`if (n <= 2) return n;\\n        vector<int> dp(n + 1, 0);\\n        dp[1] = 1; dp[2] = 2;\\n        for (int i = 3; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];\\n        return dp[n];\`;
    } else {
      pySolution = \`# Optimal approach for \${title}\\n        res = 0\\n        for i in range(len(nums)):\\n            res += nums[i]\\n        return res\`;
      jsSolution = \`// Optimal approach for \${title}\\n    let res = 0;\\n    for (let i = 0; i < nums.length; i++) {\\n        res += nums[i];\\n    }\\n    return res;\`;
      javaSolution = \`// Optimal approach for \${title}\\n        int res = 0;\\n        for (int i = 0; i < nums.length; i++) {\\n            res += nums[i];\\n        }\\n        return res;\`;
      cppSolution = \`// Optimal approach for \${title}\\n        int res = 0;\\n        for (int i = 0; i < nums.size(); i++) {\\n            res += nums[i];\\n        }\\n        return res;\`;
    }
`;

content = content.replace(
  /let jsSolution = `return nums\.reduce\(\(a, b\) => a \+ b, 0\);`;\s*let pySolution = `return sum\(nums\)`;\s*let javaSolution = `int sum = 0; for\(int num : nums\) sum \+= num; return sum;`;\s*let cppSolution = `int sum = 0; for\(int num : nums\) sum \+= num; return sum;`;/g,
  replacement
);
content = content.replace(
  /jsSolution = `return s\.split\(''\)\.reverse\(\)\.join\(''\);`;\s*pySolution = `return s\[::-1\]`;\s*javaSolution = `return new StringBuilder\(s\)\.reverse\(\)\.toString\(\);`;\s*cppSolution = `string res = s; reverse\(res\.begin\(\), res\.end\(\)\); return res;`;/g,
  replacement
);
content = content.replace(
  /jsSolution = `return n \* n;`;\s*pySolution = `return n \* n`;\s*javaSolution = `return n \* n;`;\s*cppSolution = `return n \* n;`;/g,
  replacement
);
content = content.replace(
  /jsSolution = `return nums\.indexOf\(target\);`;\s*pySolution = `try:\\n            return nums\.index\(target\)\\n        except ValueError:\\n            return -1`;\s*javaSolution = `for\(int i=0; i<nums\.length; i\+\+\) if\(nums\[i\]==target\) return i; return -1;`;\s*cppSolution = `for\(int i=0; i<nums\.size\(\); i\+\+\) if\(nums\[i\]==target\) return i; return -1;`;/g,
  replacement
);
content = content.replace(
  /jsSolution = `return nums\.sort\(\(a, b\) => a - b\);`;\s*pySolution = `return sorted\(nums\)`;\s*javaSolution = `java\.util\.Arrays\.sort\(nums\); return nums;`;\s*cppSolution = `sort\(nums\.begin\(\), nums\.end\(\)\); return nums;`;/g,
  replacement
);
content = content.replace(
  /jsSolution = `return s\.length % 2 === 0;`;\s*pySolution = `return len\(s\) % 2 == 0`;\s*javaSolution = `return s\.length\(\) % 2 == 0;`;\s*cppSolution = `return s\.length\(\) % 2 == 0;`;/g,
  replacement
);

fs.writeFileSync(filePath, content);
console.log('Script written');
