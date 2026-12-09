import mongoose from "mongoose";
import dotenv from "dotenv";
import Problem from "../models/Problem";
import User from "../models/User";

dotenv.config();

const starterTemplates = {
  arrayWithTarget: {
    cpp: "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    vector<int> a;\n    for (int x; cin >> x; ) a.push_back(x);\n    int target = a.back();\n    a.pop_back();\n    return 0;\n}",
    python: "data = list(map(int, input().split()))\nnums, target = data[:-1], data[-1]\n",
    javascript: "const data = require('fs').readFileSync(0, 'utf-8').trim().split(/\\s+/).map(Number);\nconst target = data.pop();\n",
    java: "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}",
  },
  singleArray: {
    cpp: "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    vector<int> nums;\n    for (int x; cin >> x; ) nums.push_back(x);\n    return 0;\n}",
    python: "nums = list(map(int, input().split()))\n",
    javascript: "const nums = require('fs').readFileSync(0, 'utf-8').trim().split(/\\s+/).map(Number);\n",
    java: "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n    }\n}",
  },
  singleString: {
    cpp: "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    string s;\n    cin >> s;\n    return 0;\n}",
    python: "s = input().strip()\n",
    javascript: "const s = require('fs').readFileSync(0, 'utf-8').trim();\n",
    java: "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n    }\n}",
  },
  twoStrings: {
    cpp: "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    string s, t;\n    cin >> s >> t;\n    return 0;\n}",
    python: "s, t = input().split()\n",
    javascript: "const [s, t] = require('fs').readFileSync(0, 'utf-8').trim().split(/\\s+/);\n",
    java: "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next(), t = sc.next();\n    }\n}",
  },
  singleInt: {
    cpp: "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    return 0;\n}",
    python: "n = int(input())\n",
    javascript: "const n = Number(require('fs').readFileSync(0, 'utf-8').trim());\n",
    java: "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n    }\n}",
  },
};

const problems = [
  // --- EASY (9 Problems) ---
  {
    title: "Two Sum",
    description:
      "Given space-separated integers where the last integer is target and the preceding integers form nums, print the 0-based indices of the two numbers that add up to target.",
    constraints: "2 <= nums.length <= 10^4",
    difficulty: "easy",
    tags: ["arrays", "hashmap"],
    examples: [
      { input: "2 7 11 15 9", output: "0 1", explanation: "nums[0] + nums[1] = 2 + 7 = 9" },
    ],
    testCases: [
      { input: "2 7 9", expectedOutput: "0 1", isHidden: false },
      { input: "3 2 4 6", expectedOutput: "1 2", isHidden: false },
      { input: "3 3 6", expectedOutput: "0 1", isHidden: true },
      { input: "-1 -2 -3 -4 -5 -8", expectedOutput: "2 4", isHidden: true },
      { input: "10 20 30 40 70", expectedOutput: "2 3", isHidden: true },
    ],
    starterCode: starterTemplates.arrayWithTarget,
  },
  {
    title: "Valid Palindrome",
    description:
      "Given a lowercase string s, print true if it reads the same forward and backward, otherwise print false.",
    constraints: "1 <= s.length <= 2 * 10^5",
    difficulty: "easy",
    tags: ["strings", "two-pointers"],
    examples: [
      { input: "racecar", output: "true", explanation: "racecar reversed is racecar." },
    ],
    testCases: [
      { input: "racecar", expectedOutput: "true", isHidden: false },
      { input: "hello", expectedOutput: "false", isHidden: false },
      { input: "a", expectedOutput: "true", isHidden: true },
      { input: "madam", expectedOutput: "true", isHidden: true },
      { input: "codebattle", expectedOutput: "false", isHidden: true },
    ],
    starterCode: starterTemplates.singleString,
  },
  {
    title: "Valid Parentheses",
    description:
      "Given a string s containing only '(', ')', '{', '}', '[' and ']', print true if the brackets are balanced and properly nested, otherwise print false.",
    constraints: "1 <= s.length <= 10^4",
    difficulty: "easy",
    tags: ["stack", "strings"],
    examples: [
      { input: "()[]{}", output: "true", explanation: "Every bracket closes in valid order." },
    ],
    testCases: [
      { input: "()", expectedOutput: "true", isHidden: false },
      { input: "()[]{}", expectedOutput: "true", isHidden: false },
      { input: "(]", expectedOutput: "false", isHidden: true },
      { input: "([)]", expectedOutput: "false", isHidden: true },
      { input: "{[]}", expectedOutput: "true", isHidden: true },
    ],
    starterCode: starterTemplates.singleString,
  },
  {
    title: "Binary Search",
    description:
      "Given sorted space-separated integers where the last integer is target and preceding integers form nums, print the 0-based index of target or -1 if not found.",
    constraints: "1 <= nums.length <= 10^4",
    difficulty: "easy",
    tags: ["arrays", "binary-search"],
    examples: [
      { input: "-1 0 3 5 9 12 9", output: "4", explanation: "9 is at index 4." },
    ],
    testCases: [
      { input: "-1 0 3 5 9 12 9", expectedOutput: "4", isHidden: false },
      { input: "-1 0 3 5 9 12 2", expectedOutput: "-1", isHidden: false },
      { input: "5 5", expectedOutput: "0", isHidden: true },
      { input: "2 4 6 8 10 10", expectedOutput: "4", isHidden: true },
      { input: "1 3 5 7 0", expectedOutput: "-1", isHidden: true },
    ],
    starterCode: starterTemplates.arrayWithTarget,
  },
  {
    title: "Climbing Stairs",
    description:
      "You are climbing a staircase with n steps. Each time you can climb 1 or 2 steps. Given n, print the number of distinct ways to reach the top.",
    constraints: "1 <= n <= 45",
    difficulty: "easy",
    tags: ["dynamic-programming", "math"],
    examples: [
      { input: "3", output: "3", explanation: "1+1+1, 1+2, and 2+1." },
    ],
    testCases: [
      { input: "2", expectedOutput: "2", isHidden: false },
      { input: "3", expectedOutput: "3", isHidden: false },
      { input: "1", expectedOutput: "1", isHidden: true },
      { input: "5", expectedOutput: "8", isHidden: true },
      { input: "10", expectedOutput: "89", isHidden: true },
    ],
    starterCode: starterTemplates.singleInt,
  },
  {
    title: "Best Time to Buy and Sell Stock",
    description:
      "Given space-separated stock prices where prices[i] is the price on day i, print the maximum profit from one buy and one later sell (0 if no profit).",
    constraints: "1 <= prices.length <= 10^5",
    difficulty: "easy",
    tags: ["arrays", "greedy"],
    examples: [
      { input: "7 1 5 3 6 4", output: "5", explanation: "Buy at 1 and sell at 6." },
    ],
    testCases: [
      { input: "7 1 5 3 6 4", expectedOutput: "5", isHidden: false },
      { input: "7 6 4 3 1", expectedOutput: "0", isHidden: false },
      { input: "2 4 1", expectedOutput: "2", isHidden: true },
      { input: "1 2", expectedOutput: "1", isHidden: true },
      { input: "3 3 3 3", expectedOutput: "0", isHidden: true },
    ],
    starterCode: starterTemplates.singleArray,
  },
  {
    title: "Contains Duplicate",
    description:
      "Given space-separated integers nums, print true if any value appears at least twice in the array, and print false if every element is distinct.",
    constraints: "1 <= nums.length <= 10^5",
    difficulty: "easy",
    tags: ["arrays", "hashmap"],
    examples: [
      { input: "1 2 3 1", output: "true", explanation: "1 appears twice." },
    ],
    testCases: [
      { input: "1 2 3 1", expectedOutput: "true", isHidden: false },
      { input: "1 2 3 4", expectedOutput: "false", isHidden: false },
      { input: "1 1 1 3 3 4 3 2 4 2", expectedOutput: "true", isHidden: true },
      { input: "99", expectedOutput: "false", isHidden: true },
      { input: "-5 -2 -5", expectedOutput: "true", isHidden: true },
    ],
    starterCode: starterTemplates.singleArray,
  },
  {
    title: "Valid Anagram",
    description:
      "Given two space-separated lowercase strings s and t, print true if t is an anagram of s, and false otherwise.",
    constraints: "1 <= s.length, t.length <= 5 * 10^4",
    difficulty: "easy",
    tags: ["strings", "hashmap", "sorting"],
    examples: [
      { input: "anagram nagaram", output: "true", explanation: "Both contain identical character counts." },
    ],
    testCases: [
      { input: "anagram nagaram", expectedOutput: "true", isHidden: false },
      { input: "rat car", expectedOutput: "false", isHidden: false },
      { input: "listen silent", expectedOutput: "true", isHidden: true },
      { input: "a ab", expectedOutput: "false", isHidden: true },
      { input: "aacc ccac", expectedOutput: "false", isHidden: true },
    ],
    starterCode: starterTemplates.twoStrings,
  },
  {
    title: "Missing Number",
    description:
      "Given n distinct space-separated numbers taken from 0, 1, 2, ..., n, print the one number in the range that is missing from the array.",
    constraints: "1 <= n <= 10^4",
    difficulty: "easy",
    tags: ["arrays", "math", "bit-manipulation"],
    examples: [
      { input: "3 0 1", output: "2", explanation: "n = 3, so 2 is missing." },
    ],
    testCases: [
      { input: "3 0 1", expectedOutput: "2", isHidden: false },
      { input: "0 1", expectedOutput: "2", isHidden: false },
      { input: "9 6 4 2 3 5 7 0 1", expectedOutput: "8", isHidden: true },
      { input: "0", expectedOutput: "1", isHidden: true },
      { input: "1", expectedOutput: "0", isHidden: true },
    ],
    starterCode: starterTemplates.singleArray,
  },

  // --- MEDIUM (8 Problems) ---
  {
    title: "Maximum Subarray",
    description:
      "Given space-separated integers nums, find the contiguous subarray with the largest sum and print its sum.",
    constraints: "1 <= nums.length <= 10^5",
    difficulty: "medium",
    tags: ["arrays", "dynamic-programming"],
    examples: [
      { input: "-2 1 -3 4 -1 2 1 -5 4", output: "6", explanation: "[4,-1,2,1] sums to 6." },
    ],
    testCases: [
      { input: "-2 1 -3 4 -1 2 1 -5 4", expectedOutput: "6", isHidden: false },
      { input: "1", expectedOutput: "1", isHidden: false },
      { input: "5 4 -1 7 8", expectedOutput: "23", isHidden: true },
      { input: "-5 -2 -9 -1", expectedOutput: "-1", isHidden: true },
      { input: "0 -3 1 1", expectedOutput: "2", isHidden: true },
    ],
    starterCode: starterTemplates.singleArray,
  },
  {
    title: "Coin Change",
    description:
      "Given space-separated integers where the last integer is amount and preceding integers are coin denominations, print the fewest coins needed to make amount, or -1 if impossible.",
    constraints: "1 <= coins.length <= 12, 0 <= amount <= 10^4",
    difficulty: "medium",
    tags: ["dynamic-programming"],
    examples: [
      { input: "1 2 5 11", output: "3", explanation: "11 = 5 + 5 + 1." },
    ],
    testCases: [
      { input: "1 2 5 11", expectedOutput: "3", isHidden: false },
      { input: "2 3", expectedOutput: "-1", isHidden: false },
      { input: "1 0", expectedOutput: "0", isHidden: true },
      { input: "1 3 4 6", expectedOutput: "2", isHidden: true },
      { input: "2 5 10 1 27", expectedOutput: "4", isHidden: true },
    ],
    starterCode: starterTemplates.arrayWithTarget,
  },
  {
    title: "Longest Increasing Subsequence",
    description:
      "Given space-separated integers nums, print the length of the longest strictly increasing subsequence.",
    constraints: "1 <= nums.length <= 2500",
    difficulty: "medium",
    tags: ["dynamic-programming", "binary-search"],
    examples: [
      { input: "10 9 2 5 3 7 101 18", output: "4", explanation: "[2,3,7,101] has length 4." },
    ],
    testCases: [
      { input: "10 9 2 5 3 7 101 18", expectedOutput: "4", isHidden: false },
      { input: "0 1 0 3 2 3", expectedOutput: "4", isHidden: false },
      { input: "7 7 7 7 7", expectedOutput: "1", isHidden: true },
      { input: "1 2 3 4 5", expectedOutput: "5", isHidden: true },
      { input: "5 4 3 2 1", expectedOutput: "1", isHidden: true },
    ],
    starterCode: starterTemplates.singleArray,
  },
  {
    title: "House Robber",
    description:
      "Given space-separated non-negative integers representing money in each house along a street, print the maximum money you can rob without robbing two adjacent houses.",
    constraints: "1 <= nums.length <= 100",
    difficulty: "medium",
    tags: ["dynamic-programming"],
    examples: [
      { input: "1 2 3 1", output: "4", explanation: "Rob house 1 (1) and house 3 (3) = 4." },
    ],
    testCases: [
      { input: "1 2 3 1", expectedOutput: "4", isHidden: false },
      { input: "2 7 9 3 1", expectedOutput: "12", isHidden: false },
      { input: "2 1 1 2", expectedOutput: "4", isHidden: true },
      { input: "5", expectedOutput: "5", isHidden: true },
      { input: "0 0 0", expectedOutput: "0", isHidden: true },
    ],
    starterCode: starterTemplates.singleArray,
  },
  {
    title: "Container With Most Water",
    description:
      "Given n non-negative integers height[i] representing vertical lines at coordinate i, print the maximum area of water a container formed by two lines can store.",
    constraints: "2 <= height.length <= 10^5",
    difficulty: "medium",
    tags: ["arrays", "two-pointers", "greedy"],
    examples: [
      { input: "1 8 6 2 5 4 8 3 7", output: "49", explanation: "Lines at index 1 and 8 hold min(8,7)*(8-1) = 49." },
    ],
    testCases: [
      { input: "1 8 6 2 5 4 8 3 7", expectedOutput: "49", isHidden: false },
      { input: "1 1", expectedOutput: "1", isHidden: false },
      { input: "4 3 2 1 4", expectedOutput: "16", isHidden: true },
      { input: "1 2 1", expectedOutput: "2", isHidden: true },
      { input: "2 3 4 5 18 17 6", expectedOutput: "17", isHidden: true },
    ],
    starterCode: starterTemplates.singleArray,
  },
  {
    title: "Product of Array Except Self",
    description:
      "Given space-separated integers nums, print space-separated integers answer where answer[i] equals the product of all elements of nums except nums[i] without using division.",
    constraints: "2 <= nums.length <= 10^5",
    difficulty: "medium",
    tags: ["arrays", "prefix-sum"],
    examples: [
      { input: "1 2 3 4", output: "24 12 8 6", explanation: "Products excluding each index." },
    ],
    testCases: [
      { input: "1 2 3 4", expectedOutput: "24 12 8 6", isHidden: false },
      { input: "-1 1 0 -3 3", expectedOutput: "0 0 9 0 0", isHidden: false },
      { input: "2 3", expectedOutput: "3 2", isHidden: true },
      { input: "0 0", expectedOutput: "0 0", isHidden: true },
      { input: "1 -1 1 -1", expectedOutput: "1 -1 1 -1", isHidden: true },
    ],
    starterCode: starterTemplates.singleArray,
  },
  {
    title: "Longest Substring Without Repeating Characters",
    description:
      "Given a string s without spaces, print the length of the longest contiguous substring without repeating characters.",
    constraints: "1 <= s.length <= 5 * 10^4",
    difficulty: "medium",
    tags: ["strings", "sliding-window", "hashmap"],
    examples: [
      { input: "abcabcbb", output: "3", explanation: "Longest substring is abc with length 3." },
    ],
    testCases: [
      { input: "abcabcbb", expectedOutput: "3", isHidden: false },
      { input: "bbbbb", expectedOutput: "1", isHidden: false },
      { input: "pwwkew", expectedOutput: "3", isHidden: true },
      { input: "abcdef", expectedOutput: "6", isHidden: true },
      { input: "dvdf", expectedOutput: "3", isHidden: true },
    ],
    starterCode: starterTemplates.singleString,
  },
  {
    title: "Search in Rotated Sorted Array",
    description:
      "Given a rotated sorted array of distinct integers followed by target as the final integer, print the 0-based index of target in nums, or -1 if it is not present.",
    constraints: "1 <= nums.length <= 5000",
    difficulty: "medium",
    tags: ["arrays", "binary-search"],
    examples: [
      { input: "4 5 6 7 0 1 2 0", output: "4", explanation: "0 is located at index 4." },
    ],
    testCases: [
      { input: "4 5 6 7 0 1 2 0", expectedOutput: "4", isHidden: false },
      { input: "4 5 6 7 0 1 2 3", expectedOutput: "-1", isHidden: false },
      { input: "1 0", expectedOutput: "-1", isHidden: true },
      { input: "1 1", expectedOutput: "0", isHidden: true },
      { input: "5 1 3 3", expectedOutput: "2", isHidden: true },
    ],
    starterCode: starterTemplates.arrayWithTarget,
  },

  // --- HARD (3 Problems) ---
  {
    title: "Trapping Rain Water",
    description:
      "Given space-separated non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
    constraints: "1 <= height.length <= 2 * 10^4",
    difficulty: "hard",
    tags: ["arrays", "two-pointers", "stack"],
    examples: [
      { input: "0 1 0 2 1 0 1 3 2 1 2 1", output: "6", explanation: "6 units of rain water trapped." },
    ],
    testCases: [
      { input: "0 1 0 2 1 0 1 3 2 1 2 1", expectedOutput: "6", isHidden: false },
      { input: "4 2 0 3 2 5", expectedOutput: "9", isHidden: false },
      { input: "1 2 3 4", expectedOutput: "0", isHidden: true },
      { input: "3 0 2 0 4", expectedOutput: "7", isHidden: true },
      { input: "5 1 5", expectedOutput: "4", isHidden: true },
    ],
    starterCode: starterTemplates.singleArray,
  },
  {
    title: "Edit Distance",
    description:
      "Given two space-separated lowercase words word1 and word2, print the minimum number of operations (insert, delete, or replace a character) required to convert word1 to word2.",
    constraints: "1 <= word1.length, word2.length <= 500",
    difficulty: "hard",
    tags: ["strings", "dynamic-programming"],
    examples: [
      { input: "horse ros", output: "3", explanation: "horse -> rorse -> rose -> ros." },
    ],
    testCases: [
      { input: "horse ros", expectedOutput: "3", isHidden: false },
      { input: "intention execution", expectedOutput: "5", isHidden: false },
      { input: "abc abc", expectedOutput: "0", isHidden: true },
      { input: "kitten sitting", expectedOutput: "3", isHidden: true },
      { input: "a b", expectedOutput: "1", isHidden: true },
    ],
    starterCode: starterTemplates.twoStrings,
  },
  {
    title: "Largest Rectangle in Histogram",
    description:
      "Given space-separated integers heights representing the histogram's bar height where the width of each bar is 1, print the area of the largest rectangle in the histogram.",
    constraints: "1 <= heights.length <= 10^5",
    difficulty: "hard",
    tags: ["arrays", "stack", "monotonic-stack"],
    examples: [
      { input: "2 1 5 6 2 3", output: "10", explanation: "Bars of height 5 and 6 form an area of 10." },
    ],
    testCases: [
      { input: "2 1 5 6 2 3", expectedOutput: "10", isHidden: false },
      { input: "2 4", expectedOutput: "4", isHidden: false },
      { input: "6 2 5 4 5 1 6", expectedOutput: "12", isHidden: true },
      { input: "1 1 1 1", expectedOutput: "4", isHidden: true },
      { input: "5", expectedOutput: "5", isHidden: true },
    ],
    starterCode: starterTemplates.singleArray,
  },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI!);
  const creator = await User.findOne();
  if (!creator) {
    throw new Error("No user found in database. Register at least one user first.");
  }

  for (const prob of problems) {
    await Problem.findOneAndUpdate(
      { title: prob.title },
      { ...prob, createdBy: creator._id, isActive: true },
      { upsert: true, returnDocument: "after" }
    );
  }

  const totalProblems = await Problem.countDocuments({ isActive: true });
  const allActive = await Problem.find({ isActive: true });
  const totalCases = allActive.reduce((sum, p) => sum + p.testCases.length, 0);

  console.log(`Seed complete -> Active problems: ${totalProblems} \vert{} Total test cases:${totalCases}`);
  process.exit(0);
};

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});