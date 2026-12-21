const A2ZProblem = require("../models/A2ZProblem");

// ==========================================
// STRIVER A2Z PROBLEMS
// 10 PROBLEMS PER TOPIC
// TOTAL = 180 PROBLEMS
// ==========================================

const problems = [

  // ==========================================
  // 1. LEARN THE BASICS - 10
  // ==========================================

  {
    topic: "Learn the Basics",
    title: "Count Digits",
    description: "Given an integer N, count the number of digits present in the number.",
    difficulty: "Easy",
    problemLink: "https://www.geeksforgeeks.org/problems/count-digits5716/1",
    solutionLink: "",
    companies: [],
    tags: ["Math", "Basic"],
  },

  {
    topic: "Learn the Basics",
    title: "Reverse a Number",
    description: "Given an integer N, reverse the digits of the number.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/reverse-integer/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Math", "Basic"],
  },

  {
    topic: "Learn the Basics",
    title: "Palindrome Number",
    description: "Determine whether a number reads the same forward and backward.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/palindrome-number/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Math", "Palindrome"],
  },

  {
    topic: "Learn the Basics",
    title: "Armstrong Number",
    description: "Determine whether a given number is an Armstrong number.",
    difficulty: "Easy",
    problemLink: "https://www.geeksforgeeks.org/problems/armstrong-numbers2727/1",
    solutionLink: "",
    companies: [],
    tags: ["Math", "Number Theory"],
  },

  {
    topic: "Learn the Basics",
    title: "GCD of Two Numbers",
    description: "Find the greatest common divisor of two integers.",
    difficulty: "Easy",
    problemLink: "https://www.geeksforgeeks.org/problems/gcd-of-two-numbers3459/1",
    solutionLink: "",
    companies: [],
    tags: ["Math", "GCD"],
  },

  {
    topic: "Learn the Basics",
    title: "LCM of Two Numbers",
    description: "Find the least common multiple of two integers.",
    difficulty: "Easy",
    problemLink: "https://www.geeksforgeeks.org/problems/lcm-and-gcd4516/1",
    solutionLink: "",
    companies: [],
    tags: ["Math", "LCM"],
  },

  {
    topic: "Learn the Basics",
    title: "Check Prime Number",
    description: "Determine whether a given integer is prime.",
    difficulty: "Easy",
    problemLink: "https://www.geeksforgeeks.org/problems/prime-number2314/1",
    solutionLink: "",
    companies: [],
    tags: ["Math", "Prime Number"],
  },

  {
    topic: "Learn the Basics",
    title: "Print All Divisors",
    description: "Print all divisors of a given integer.",
    difficulty: "Easy",
    problemLink: "https://www.geeksforgeeks.org/problems/all-divisors-of-a-number/1",
    solutionLink: "",
    companies: [],
    tags: ["Math", "Divisors"],
  },

  {
    topic: "Learn the Basics",
    title: "Check Perfect Number",
    description: "Determine whether a given number is a perfect number.",
    difficulty: "Easy",
    problemLink: "https://www.geeksforgeeks.org/problems/perfect-numbers3207/1",
    solutionLink: "",
    companies: [],
    tags: ["Math", "Number Theory"],
  },

  {
    topic: "Learn the Basics",
    title: "Sum of First N Numbers",
    description: "Calculate the sum of all integers from 1 to N.",
    difficulty: "Easy",
    problemLink: "https://www.geeksforgeeks.org/problems/sum-of-first-n-terms5846/1",
    solutionLink: "",
    companies: [],
    tags: ["Math", "Basic"],
  },


  // ==========================================
  // 2. SORTING - 10
  // ==========================================

  {
    topic: "Learn Important Sorting Techniques",
    title: "Selection Sort",
    description: "Sort an array using selection sort.",
    difficulty: "Easy",
    problemLink: "https://www.geeksforgeeks.org/problems/selection-sort/1",
    solutionLink: "",
    companies: [],
    tags: ["Sorting"],
  },

  {
    topic: "Learn Important Sorting Techniques",
    title: "Bubble Sort",
    description: "Sort an array using bubble sort.",
    difficulty: "Easy",
    problemLink: "https://www.geeksforgeeks.org/problems/bubble-sort/1",
    solutionLink: "",
    companies: [],
    tags: ["Sorting"],
  },

  {
    topic: "Learn Important Sorting Techniques",
    title: "Insertion Sort",
    description: "Sort an array using insertion sort.",
    difficulty: "Easy",
    problemLink: "https://www.geeksforgeeks.org/problems/insertion-sort/1",
    solutionLink: "",
    companies: [],
    tags: ["Sorting"],
  },

  {
    topic: "Learn Important Sorting Techniques",
    title: "Merge Sort",
    description: "Sort an array using the merge sort algorithm.",
    difficulty: "Medium",
    problemLink: "https://www.geeksforgeeks.org/problems/merge-sort/1",
    solutionLink: "",
    companies: [],
    tags: ["Sorting", "Divide and Conquer"],
  },

  {
    topic: "Learn Important Sorting Techniques",
    title: "Quick Sort",
    description: "Sort an array using the quick sort algorithm.",
    difficulty: "Medium",
    problemLink: "https://www.geeksforgeeks.org/problems/quick-sort/1",
    solutionLink: "",
    companies: [],
    tags: ["Sorting", "Divide and Conquer"],
  },

  {
    topic: "Learn Important Sorting Techniques",
    title: "Sort an Array",
    description: "Sort an integer array in ascending order.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/sort-an-array/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Sorting", "Array"],
  },

  {
    topic: "Learn Important Sorting Techniques",
    title: "Sort Colors",
    description: "Sort an array containing 0, 1 and 2 in-place.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/sort-colors/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft", "Google"],
    tags: ["Sorting", "Array", "Dutch National Flag"],
  },

  {
    topic: "Learn Important Sorting Techniques",
    title: "Merge Sorted Array",
    description: "Merge two sorted arrays into one sorted array.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/merge-sorted-array/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Sorting", "Array"],
  },

  {
    topic: "Learn Important Sorting Techniques",
    title: "Relative Sort Array",
    description: "Sort one array according to the ordering defined by another array.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/relative-sort-array/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Sorting", "Hash Map"],
  },

  {
    topic: "Learn Important Sorting Techniques",
    title: "Largest Number",
    description: "Arrange numbers to form the largest possible number.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/largest-number/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Sorting", "Greedy"],
  },


  // ==========================================
  // 3. ARRAYS - 10
  // ==========================================

  {
    topic: "Solve Problems on Arrays",
    title: "Two Sum",
    description: "Find two numbers whose sum equals the target.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/two-sum/",
    solutionLink: "",
    companies: ["Google", "Amazon", "Microsoft"],
    tags: ["Array", "Hash Map"],
  },

  {
    topic: "Solve Problems on Arrays",
    title: "Best Time to Buy and Sell Stock",
    description: "Find the maximum profit from buying and selling a stock once.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Array", "Greedy"],
  },

  {
    topic: "Solve Problems on Arrays",
    title: "Maximum Subarray",
    description: "Find the contiguous subarray with the largest sum.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/maximum-subarray/",
    solutionLink: "",
    companies: ["Amazon", "Google", "Microsoft"],
    tags: ["Array", "Dynamic Programming"],
  },

  {
    topic: "Solve Problems on Arrays",
    title: "Move Zeroes",
    description: "Move all zeroes to the end while maintaining relative order.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/move-zeroes/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Array", "Two Pointer"],
  },

  {
    topic: "Solve Problems on Arrays",
    title: "Remove Duplicates from Sorted Array",
    description: "Remove duplicates from a sorted array in-place.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Array", "Two Pointer"],
  },

  {
    topic: "Solve Problems on Arrays",
    title: "Majority Element",
    description: "Find the element that appears more than n/2 times.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/majority-element/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Array", "Boyer Moore"],
  },

  {
    topic: "Solve Problems on Arrays",
    title: "Missing Number",
    description: "Find the missing number from an array containing numbers from 0 to n.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/missing-number/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Array", "Math", "XOR"],
  },

  {
    topic: "Solve Problems on Arrays",
    title: "Maximum Product Subarray",
    description: "Find the contiguous subarray having the largest product.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/maximum-product-subarray/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Array", "Dynamic Programming"],
  },

  {
    topic: "Solve Problems on Arrays",
    title: "Rotate Array",
    description: "Rotate an array to the right by k positions.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/rotate-array/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Array", "Rotation"],
  },

  {
    topic: "Solve Problems on Arrays",
    title: "3Sum",
    description: "Find all unique triplets whose sum is zero.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/3sum/",
    solutionLink: "",
    companies: ["Amazon", "Google", "Microsoft"],
    tags: ["Array", "Two Pointer", "Sorting"],
  },


  // ==========================================
  // 4. BINARY SEARCH - 10
  // ==========================================

  {
    topic: "Binary Search",
    title: "Binary Search",
    description: "Search for a target element in a sorted array.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/binary-search/",
    solutionLink: "",
    companies: ["Google", "Microsoft", "Amazon"],
    tags: ["Binary Search", "Array"],
  },

  {
    topic: "Binary Search",
    title: "Search Insert Position",
    description: "Find the index where a target should be inserted in a sorted array.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/search-insert-position/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Binary Search"],
  },

  {
    topic: "Binary Search",
    title: "First and Last Position",
    description: "Find the first and last position of a target in a sorted array.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Binary Search", "Array"],
  },

  {
    topic: "Binary Search",
    title: "Search in Rotated Sorted Array",
    description: "Search for a target in a rotated sorted array.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Binary Search", "Array"],
  },

  {
    topic: "Binary Search",
    title: "Find Minimum in Rotated Sorted Array",
    description: "Find the minimum element in a rotated sorted array.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Binary Search"],
  },

  {
    topic: "Binary Search",
    title: "Sqrt(x)",
    description: "Return the integer square root of a non-negative integer.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/sqrtx/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Binary Search", "Math"],
  },

  {
    topic: "Binary Search",
    title: "Koko Eating Bananas",
    description: "Find the minimum eating speed required to finish all bananas within h hours.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/koko-eating-bananas/",
    solutionLink: "",
    companies: ["Google", "Amazon"],
    tags: ["Binary Search", "Search Space"],
  },

  {
    topic: "Binary Search",
    title: "Capacity To Ship Packages Within D Days",
    description: "Find the minimum ship capacity needed to ship packages within D days.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Binary Search", "Search Space"],
  },

  {
    topic: "Binary Search",
    title: "Aggressive Cows",
    description: "Place cows in stalls so that the minimum distance between cows is maximized.",
    difficulty: "Medium",
    problemLink: "https://www.geeksforgeeks.org/problems/aggressive-cows/1",
    solutionLink: "",
    companies: [],
    tags: ["Binary Search", "Greedy"],
  },

  {
    topic: "Binary Search",
    title: "Median of Two Sorted Arrays",
    description: "Find the median of two sorted arrays.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    solutionLink: "",
    companies: ["Google", "Amazon", "Microsoft"],
    tags: ["Binary Search", "Array"],
  },


  // ==========================================
  // 5. STRINGS - 10
  // ==========================================

  {
    topic: "Strings",
    title: "Valid Anagram",
    description: "Determine whether two strings are anagrams.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/valid-anagram/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["String", "Hash Map"],
  },

  {
    topic: "Strings",
    title: "Valid Palindrome",
    description: "Check whether a string is a palindrome.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/valid-palindrome/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["String", "Two Pointer"],
  },

  {
    topic: "Strings",
    title: "Reverse String",
    description: "Reverse a string in-place.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/reverse-string/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["String", "Two Pointer"],
  },

  {
    topic: "Strings",
    title: "Longest Common Prefix",
    description: "Find the longest common prefix among an array of strings.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/longest-common-prefix/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["String"],
  },

  {
    topic: "Strings",
    title: "Valid Parentheses",
    description: "Determine whether brackets in a string are balanced.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/valid-parentheses/",
    solutionLink: "",
    companies: ["Amazon", "Google", "Meta"],
    tags: ["String", "Stack"],
  },

  {
    topic: "Strings",
    title: "Isomorphic Strings",
    description: "Determine whether two strings are isomorphic.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/isomorphic-strings/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["String", "Hash Map"],
  },

  {
    topic: "Strings",
    title: "Group Anagrams",
    description: "Group strings that are anagrams of each other.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/group-anagrams/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["String", "Hash Map"],
  },

  {
    topic: "Strings",
    title: "Longest Substring Without Repeating Characters",
    description: "Find the longest substring without repeating characters.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["String", "Sliding Window"],
  },

  {
    topic: "Strings",
    title: "String to Integer (atoi)",
    description: "Convert a string into a signed integer following specified rules.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/string-to-integer-atoi/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["String", "Parsing"],
  },

  {
    topic: "Strings",
    title: "Longest Repeating Character Replacement",
    description: "Find the longest substring that can be made of the same character after at most k replacements.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/longest-repeating-character-replacement/",
    solutionLink: "",
    companies: ["Google", "Amazon"],
    tags: ["String", "Sliding Window"],
  },


  // ==========================================
  // 6. LINKED LIST - 10
  // ==========================================

  {
    topic: "Learn Linked List",
    title: "Reverse Linked List",
    description: "Reverse a singly linked list.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/reverse-linked-list/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft", "Apple"],
    tags: ["Linked List", "Pointers"],
  },

  {
    topic: "Learn Linked List",
    title: "Middle of the Linked List",
    description: "Find the middle node of a linked list.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/middle-of-the-linked-list/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Linked List", "Two Pointer"],
  },

  {
    topic: "Learn Linked List",
    title: "Linked List Cycle",
    description: "Determine whether a linked list contains a cycle.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/linked-list-cycle/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Linked List", "Two Pointer"],
  },

  {
    topic: "Learn Linked List",
    title: "Merge Two Sorted Lists",
    description: "Merge two sorted linked lists.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/merge-two-sorted-lists/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Linked List"],
  },

  {
    topic: "Learn Linked List",
    title: "Remove Nth Node From End",
    description: "Remove the nth node from the end of a linked list.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Linked List", "Two Pointer"],
  },

  {
    topic: "Learn Linked List",
    title: "Add Two Numbers",
    description: "Add two numbers represented by linked lists.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/add-two-numbers/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Linked List", "Math"],
  },

  {
    topic: "Learn Linked List",
    title: "Intersection of Two Linked Lists",
    description: "Find the node where two linked lists intersect.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/intersection-of-two-linked-lists/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Linked List", "Two Pointer"],
  },

  {
    topic: "Learn Linked List",
    title: "Palindrome Linked List",
    description: "Determine whether a linked list is a palindrome.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/palindrome-linked-list/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Linked List", "Palindrome"],
  },

  {
    topic: "Learn Linked List",
    title: "Rotate List",
    description: "Rotate a linked list to the right by k positions.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/rotate-list/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Linked List"],
  },

  {
    topic: "Learn Linked List",
    title: "LRU Cache",
    description: "Design an LRU cache using a hash map and doubly linked list.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/lru-cache/",
    solutionLink: "",
    companies: ["Amazon", "Google", "Microsoft"],
    tags: ["Linked List", "Hash Map", "Design"],
  },


  // ==========================================
  // 7. RECURSION - 10
  // ==========================================

  {
    topic: "Recursion",
    title: "Fibonacci Number",
    description: "Calculate the nth Fibonacci number using recursion.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/fibonacci-number/",
    solutionLink: "",
    companies: [],
    tags: ["Recursion"],
  },

  {
    topic: "Recursion",
    title: "Power of Two",
    description: "Determine whether a number is a power of two.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/power-of-two/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Recursion", "Math"],
  },

  {
    topic: "Recursion",
    title: "Factorial",
    description: "Calculate the factorial of a non-negative integer recursively.",
    difficulty: "Easy",
    problemLink: "https://www.geeksforgeeks.org/problems/factorial5739/1",
    solutionLink: "",
    companies: [],
    tags: ["Recursion", "Math"],
  },

  {
    topic: "Recursion",
    title: "Sum of Digits",
    description: "Find the sum of all digits of a number using recursion.",
    difficulty: "Easy",
    problemLink: "https://www.geeksforgeeks.org/problems/sum-of-digits1742/1",
    solutionLink: "",
    companies: [],
    tags: ["Recursion", "Math"],
  },

  {
    topic: "Recursion",
    title: "Reverse a String",
    description: "Reverse a string using recursion.",
    difficulty: "Easy",
    problemLink: "https://www.geeksforgeeks.org/problems/reverse-a-string/1",
    solutionLink: "",
    companies: [],
    tags: ["Recursion", "String"],
  },

  {
    topic: "Recursion",
    title: "Palindrome String",
    description: "Check whether a string is a palindrome using recursion.",
    difficulty: "Easy",
    problemLink: "https://www.geeksforgeeks.org/problems/palindrome-string0817/1",
    solutionLink: "",
    companies: [],
    tags: ["Recursion", "String"],
  },

  {
    topic: "Recursion",
    title: "Power Function",
    description: "Calculate x raised to the power n.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/powx-n/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Recursion", "Math"],
  },

  {
    topic: "Recursion",
    title: "Generate Parentheses",
    description: "Generate all combinations of well-formed parentheses.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/generate-parentheses/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Recursion", "Backtracking"],
  },

  {
    topic: "Recursion",
    title: "Subsets",
    description: "Generate all possible subsets of an array.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/subsets/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Recursion", "Backtracking"],
  },

  {
    topic: "Recursion",
    title: "Permutations",
    description: "Generate all permutations of an array.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/permutations/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Recursion", "Backtracking"],
  },


  // ==========================================
  // 8. BIT MANIPULATION - 10
  // ==========================================

  {
    topic: "Bit Manipulation",
    title: "Single Number",
    description: "Find the element that appears only once.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/single-number/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Bit Manipulation", "XOR"],
  },

  {
    topic: "Bit Manipulation",
    title: "Number of 1 Bits",
    description: "Count the number of set bits in an integer.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/number-of-1-bits/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Bit Manipulation"],
  },

  {
    topic: "Bit Manipulation",
    title: "Power of Two",
    description: "Check whether a number is a power of two using bit operations.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/power-of-two/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Bit Manipulation"],
  },

  {
    topic: "Bit Manipulation",
    title: "Counting Bits",
    description: "Return the number of set bits for every number from 0 to n.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/counting-bits/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Bit Manipulation", "DP"],
  },

  {
    topic: "Bit Manipulation",
    title: "Reverse Bits",
    description: "Reverse the bits of a 32-bit unsigned integer.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/reverse-bits/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Bit Manipulation"],
  },

  {
    topic: "Bit Manipulation",
    title: "Missing Number",
    description: "Find the missing number using XOR.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/missing-number/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Bit Manipulation", "XOR"],
  },

  {
    topic: "Bit Manipulation",
    title: "Find the Difference",
    description: "Find the extra character between two strings.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/find-the-difference/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Bit Manipulation", "XOR", "String"],
  },

  {
    topic: "Bit Manipulation",
    title: "Sum of Two Integers",
    description: "Calculate the sum of two integers without using + or -.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/sum-of-two-integers/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Bit Manipulation"],
  },

  {
    topic: "Bit Manipulation",
    title: "Bitwise AND of Numbers Range",
    description: "Find the bitwise AND of all numbers in a given range.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/bitwise-and-of-numbers-range/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Bit Manipulation"],
  },

  {
    topic: "Bit Manipulation",
    title: "Maximum XOR for Each Query",
    description: "Find the maximum XOR value for each query.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/maximum-xor-for-each-query/",
    solutionLink: "",
    companies: [],
    tags: ["Bit Manipulation", "XOR"],
  },


  // ==========================================
  // 9. STACK AND QUEUES - 10
  // ==========================================

  {
    topic: "Stack and Queues",
    title: "Valid Parentheses",
    description: "Determine whether brackets are correctly balanced.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/valid-parentheses/",
    solutionLink: "",
    companies: ["Amazon", "Google", "Meta"],
    tags: ["Stack", "String"],
  },

  {
    topic: "Stack and Queues",
    title: "Min Stack",
    description: "Design a stack that supports retrieving the minimum element in constant time.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/min-stack/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Stack", "Design"],
  },

  {
    topic: "Stack and Queues",
    title: "Implement Queue using Stacks",
    description: "Implement a FIFO queue using two stacks.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/implement-queue-using-stacks/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Stack", "Queue"],
  },

  {
    topic: "Stack and Queues",
    title: "Implement Stack using Queues",
    description: "Implement a LIFO stack using queues.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/implement-stack-using-queues/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Stack", "Queue"],
  },

  {
    topic: "Stack and Queues",
    title: "Next Greater Element I",
    description: "Find the next greater element for each element.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/next-greater-element-i/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Stack", "Monotonic Stack"],
  },

  {
    topic: "Stack and Queues",
    title: "Daily Temperatures",
    description: "Find how many days until a warmer temperature occurs.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/daily-temperatures/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Stack", "Monotonic Stack"],
  },

  {
    topic: "Stack and Queues",
    title: "Evaluate Reverse Polish Notation",
    description: "Evaluate an arithmetic expression written in postfix notation.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Stack"],
  },

  {
    topic: "Stack and Queues",
    title: "Largest Rectangle in Histogram",
    description: "Find the largest rectangular area in a histogram.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Stack", "Monotonic Stack"],
  },

  {
    topic: "Stack and Queues",
    title: "Trapping Rain Water",
    description: "Calculate how much rainwater can be trapped between bars.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/trapping-rain-water/",
    solutionLink: "",
    companies: ["Amazon", "Google", "Microsoft"],
    tags: ["Stack", "Two Pointer"],
  },

  {
    topic: "Stack and Queues",
    title: "Asteroid Collision",
    description: "Determine the state of asteroids after collisions.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/asteroid-collision/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Stack", "Simulation"],
  },


  // ==========================================
  // 10. SLIDING WINDOW & TWO POINTER - 10
  // ==========================================

  {
    topic: "Sliding Window & Two Pointer",
    title: "Longest Substring Without Repeating Characters",
    description: "Find the longest substring without repeating characters.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Sliding Window", "Two Pointer", "String"],
  },

  {
    topic: "Sliding Window & Two Pointer",
    title: "Longest Repeating Character Replacement",
    description: "Find the longest substring after at most k character replacements.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/longest-repeating-character-replacement/",
    solutionLink: "",
    companies: ["Google", "Amazon"],
    tags: ["Sliding Window", "String"],
  },

  {
    topic: "Sliding Window & Two Pointer",
    title: "Minimum Size Subarray Sum",
    description: "Find the minimum length subarray whose sum is at least target.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/minimum-size-subarray-sum/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Sliding Window", "Array"],
  },

  {
    topic: "Sliding Window & Two Pointer",
    title: "Maximum Average Subarray I",
    description: "Find the maximum average of a subarray of length k.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/maximum-average-subarray-i/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Sliding Window", "Array"],
  },

  {
    topic: "Sliding Window & Two Pointer",
    title: "Permutation in String",
    description: "Determine whether one string contains a permutation of another.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/permutation-in-string/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Sliding Window", "String"],
  },

  {
    topic: "Sliding Window & Two Pointer",
    title: "Find All Anagrams in a String",
    description: "Find all starting indices of anagrams of p in s.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Sliding Window", "String"],
  },

  {
    topic: "Sliding Window & Two Pointer",
    title: "3Sum",
    description: "Find all unique triplets whose sum equals zero.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/3sum/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Two Pointer", "Array"],
  },

  {
    topic: "Sliding Window & Two Pointer",
    title: "Container With Most Water",
    description: "Find two lines that form a container holding the most water.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/container-with-most-water/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Two Pointer", "Greedy"],
  },

  {
    topic: "Sliding Window & Two Pointer",
    title: "Remove Duplicates from Sorted Array",
    description: "Remove duplicates from a sorted array in-place.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Two Pointer", "Array"],
  },

  {
    topic: "Sliding Window & Two Pointer",
    title: "Trapping Rain Water",
    description: "Calculate the amount of water trapped between bars.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/trapping-rain-water/",
    solutionLink: "",
    companies: ["Amazon", "Google", "Microsoft"],
    tags: ["Two Pointer", "Array"],
  },


  // ==========================================
  // 11. HEAPS - 10
  // ==========================================

  {
    topic: "Heaps",
    title: "Kth Largest Element in an Array",
    description: "Find the kth largest element in an unsorted array.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Heap", "Array"],
  },

  {
    topic: "Heaps",
    title: "Kth Smallest Element in an Array",
    description: "Find the kth smallest element in an array.",
    difficulty: "Medium",
    problemLink: "https://www.geeksforgeeks.org/problems/kth-smallest-element5635/1",
    solutionLink: "",
    companies: [],
    tags: ["Heap", "Array"],
  },

  {
    topic: "Heaps",
    title: "Top K Frequent Elements",
    description: "Return the k most frequent elements.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/top-k-frequent-elements/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Heap", "Hash Map"],
  },

  {
    topic: "Heaps",
    title: "K Closest Points to Origin",
    description: "Find the k closest points to the origin.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/k-closest-points-to-origin/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Heap", "Geometry"],
  },

  {
    topic: "Heaps",
    title: "Merge K Sorted Lists",
    description: "Merge k sorted linked lists into one sorted list.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/merge-k-sorted-lists/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Heap", "Linked List"],
  },

  {
    topic: "Heaps",
    title: "Find Median from Data Stream",
    description: "Design a data structure that continuously returns the median.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/find-median-from-data-stream/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Heap", "Design"],
  },

  {
    topic: "Heaps",
    title: "Last Stone Weight",
    description: "Simulate repeatedly smashing the two heaviest stones.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/last-stone-weight/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Heap"],
  },

  {
    topic: "Heaps",
    title: "Task Scheduler",
    description: "Schedule tasks with a required cooldown period.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/task-scheduler/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Heap", "Greedy"],
  },

  {
    topic: "Heaps",
    title: "Reorganize String",
    description: "Rearrange characters so that no adjacent characters are equal.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/reorganize-string/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Heap", "Greedy", "String"],
  },

  {
    topic: "Heaps",
    title: "Sliding Window Maximum",
    description: "Find the maximum value in every sliding window.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/sliding-window-maximum/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Heap", "Sliding Window"],
  },


  // ==========================================
  // 12. GREEDY - 10
  // ==========================================

  {
    topic: "Greedy Algorithms",
    title: "Assign Cookies",
    description: "Assign cookies to maximize satisfied children.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/assign-cookies/",
    solutionLink: "",
    companies: [],
    tags: ["Greedy", "Sorting"],
  },

  {
    topic: "Greedy Algorithms",
    title: "Lemonade Change",
    description: "Determine whether correct change can be provided to every customer.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/lemonade-change/",
    solutionLink: "",
    companies: [],
    tags: ["Greedy"],
  },

  {
    topic: "Greedy Algorithms",
    title: "Best Time to Buy and Sell Stock",
    description: "Maximize profit from buying and selling stock once.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Greedy", "Array"],
  },

  {
    topic: "Greedy Algorithms",
    title: "Jump Game",
    description: "Determine whether the last index can be reached.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/jump-game/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Greedy", "Array"],
  },

  {
    topic: "Greedy Algorithms",
    title: "Jump Game II",
    description: "Find the minimum number of jumps required to reach the last index.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/jump-game-ii/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Greedy", "Array"],
  },

  {
    topic: "Greedy Algorithms",
    title: "Gas Station",
    description: "Find the starting gas station to complete a circular route.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/gas-station/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Greedy"],
  },

  {
    topic: "Greedy Algorithms",
    title: "Non-overlapping Intervals",
    description: "Find the minimum number of intervals to remove to eliminate overlaps.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/non-overlapping-intervals/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Greedy", "Intervals"],
  },

  {
    topic: "Greedy Algorithms",
    title: "Merge Intervals",
    description: "Merge all overlapping intervals.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/merge-intervals/",
    solutionLink: "",
    companies: ["Amazon", "Google", "Microsoft"],
    tags: ["Greedy", "Intervals"],
  },

  {
    topic: "Greedy Algorithms",
    title: "Partition Labels",
    description: "Partition a string so each character appears in at most one partition.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/partition-labels/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Greedy", "String"],
  },

  {
    topic: "Greedy Algorithms",
    title: "Candy",
    description: "Distribute candies to children while satisfying rating constraints.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/candy/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Greedy"],
  },


  // ==========================================
  // 13. BINARY TREES - 10
  // ==========================================

  {
    topic: "Binary Trees",
    title: "Binary Tree Inorder Traversal",
    description: "Return the inorder traversal of a binary tree.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Binary Tree", "Traversal"],
  },

  {
    topic: "Binary Trees",
    title: "Binary Tree Preorder Traversal",
    description: "Return the preorder traversal of a binary tree.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/binary-tree-preorder-traversal/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Binary Tree", "Traversal"],
  },

  {
    topic: "Binary Trees",
    title: "Binary Tree Postorder Traversal",
    description: "Return the postorder traversal of a binary tree.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/binary-tree-postorder-traversal/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Binary Tree", "Traversal"],
  },

  {
    topic: "Binary Trees",
    title: "Maximum Depth of Binary Tree",
    description: "Find the maximum depth of a binary tree.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Binary Tree", "DFS"],
  },

  {
    topic: "Binary Trees",
    title: "Same Tree",
    description: "Determine whether two binary trees are identical.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/same-tree/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Binary Tree", "DFS"],
  },

  {
    topic: "Binary Trees",
    title: "Invert Binary Tree",
    description: "Invert a binary tree.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/invert-binary-tree/",
    solutionLink: "",
    companies: ["Google", "Amazon"],
    tags: ["Binary Tree", "DFS"],
  },

  {
    topic: "Binary Trees",
    title: "Level Order Traversal",
    description: "Return the level-order traversal of a binary tree.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Binary Tree", "BFS"],
  },

  {
    topic: "Binary Trees",
    title: "Diameter of Binary Tree",
    description: "Find the diameter of a binary tree.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/diameter-of-binary-tree/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Binary Tree", "DFS"],
  },

  {
    topic: "Binary Trees",
    title: "Balanced Binary Tree",
    description: "Determine whether a binary tree is height-balanced.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/balanced-binary-tree/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Binary Tree", "DFS"],
  },

  {
    topic: "Binary Trees",
    title: "Lowest Common Ancestor of Binary Tree",
    description: "Find the lowest common ancestor of two nodes.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
    solutionLink: "",
    companies: ["Amazon", "Google", "Microsoft"],
    tags: ["Binary Tree", "DFS"],
  },


  // ==========================================
  // 14. BINARY SEARCH TREES - 10
  // ==========================================

  {
    topic: "Binary Search Trees",
    title: "Search in a Binary Search Tree",
    description: "Search for a value in a binary search tree.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/search-in-a-binary-search-tree/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["BST", "Binary Tree"],
  },

  {
    topic: "Binary Search Trees",
    title: "Insert into a Binary Search Tree",
    description: "Insert a value into a binary search tree.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/insert-into-a-binary-search-tree/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["BST"],
  },

  {
    topic: "Binary Search Trees",
    title: "Delete Node in a BST",
    description: "Delete a node from a binary search tree.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/delete-node-in-a-bst/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["BST"],
  },

  {
    topic: "Binary Search Trees",
    title: "Validate Binary Search Tree",
    description: "Determine whether a binary tree is a valid BST.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/validate-binary-search-tree/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["BST", "DFS"],
  },

  {
    topic: "Binary Search Trees",
    title: "Kth Smallest Element in a BST",
    description: "Find the kth smallest element in a BST.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["BST", "DFS"],
  },

  {
    topic: "Binary Search Trees",
    title: "Lowest Common Ancestor of BST",
    description: "Find the lowest common ancestor of two nodes in a BST.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["BST"],
  },

  {
    topic: "Binary Search Trees",
    title: "Convert Sorted Array to BST",
    description: "Convert a sorted array into a height-balanced BST.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["BST", "Divide and Conquer"],
  },

  {
    topic: "Binary Search Trees",
    title: "BST Iterator",
    description: "Implement an iterator over a BST.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/binary-search-tree-iterator/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["BST", "Stack"],
  },

  {
    topic: "Binary Search Trees",
    title: "Two Sum IV - Input is a BST",
    description: "Determine whether two elements in a BST sum to a target.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["BST", "Hash Set"],
  },

  {
    topic: "Binary Search Trees",
    title: "Recover Binary Search Tree",
    description: "Recover a BST where two nodes have been swapped.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/recover-binary-search-tree/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["BST", "Inorder"],
  },


  // ==========================================
  // 15. GRAPHS - 10
  // ==========================================

  {
    topic: "Graphs",
    title: "Number of Islands",
    description: "Count the number of islands in a 2D grid.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/number-of-islands/",
    solutionLink: "",
    companies: ["Amazon", "Google", "Microsoft"],
    tags: ["Graph", "BFS", "DFS"],
  },

  {
    topic: "Graphs",
    title: "Flood Fill",
    description: "Perform a flood fill on an image.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/flood-fill/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Graph", "DFS"],
  },

  {
    topic: "Graphs",
    title: "Clone Graph",
    description: "Create a deep copy of a connected graph.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/clone-graph/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Graph", "BFS", "DFS"],
  },

  {
    topic: "Graphs",
    title: "Rotting Oranges",
    description: "Find the minimum time required for all oranges to become rotten.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/rotting-oranges/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Graph", "BFS"],
  },

  {
    topic: "Graphs",
    title: "Course Schedule",
    description: "Determine whether all courses can be completed.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/course-schedule/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Graph", "Topological Sort"],
  },

  {
    topic: "Graphs",
    title: "Course Schedule II",
    description: "Return a valid order in which courses can be completed.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/course-schedule-ii/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Graph", "Topological Sort"],
  },

  {
    topic: "Graphs",
    title: "Shortest Path in Binary Matrix",
    description: "Find the shortest clear path from the top-left to bottom-right.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/shortest-path-in-binary-matrix/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Graph", "BFS"],
  },

  {
    topic: "Graphs",
    title: "Network Delay Time",
    description: "Find the time needed for all nodes to receive a signal.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/network-delay-time/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Graph", "Dijkstra"],
  },

  {
    topic: "Graphs",
    title: "Number of Provinces",
    description: "Find the number of connected components in a graph.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/number-of-provinces/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Graph", "DFS", "BFS"],
  },

  {
    topic: "Graphs",
    title: "Word Ladder",
    description: "Find the shortest transformation sequence between two words.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/word-ladder/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Graph", "BFS", "String"],
  },


  // ==========================================
  // 16. DYNAMIC PROGRAMMING - 10
  // ==========================================

  {
    topic: "Dynamic Programming",
    title: "Climbing Stairs",
    description: "Find the number of distinct ways to climb stairs.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/climbing-stairs/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Dynamic Programming"],
  },

  {
    topic: "Dynamic Programming",
    title: "House Robber",
    description: "Find the maximum amount that can be robbed without robbing adjacent houses.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/house-robber/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Dynamic Programming"],
  },

  {
    topic: "Dynamic Programming",
    title: "House Robber II",
    description: "Solve the house robbery problem when houses form a circle.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/house-robber-ii/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Dynamic Programming"],
  },

  {
    topic: "Dynamic Programming",
    title: "Coin Change",
    description: "Find the minimum number of coins required to make an amount.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/coin-change/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Dynamic Programming", "Unbounded Knapsack"],
  },

  {
    topic: "Dynamic Programming",
    title: "Coin Change II",
    description: "Find the number of combinations that make up an amount.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/coin-change-ii/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Dynamic Programming"],
  },

  {
    topic: "Dynamic Programming",
    title: "Longest Increasing Subsequence",
    description: "Find the length of the longest strictly increasing subsequence.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/longest-increasing-subsequence/",
    solutionLink: "",
    companies: ["Amazon", "Microsoft"],
    tags: ["Dynamic Programming", "Binary Search"],
  },

  {
    topic: "Dynamic Programming",
    title: "Longest Common Subsequence",
    description: "Find the length of the longest common subsequence of two strings.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/longest-common-subsequence/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Dynamic Programming", "String"],
  },

  {
    topic: "Dynamic Programming",
    title: "0/1 Knapsack",
    description: "Find the maximum value that can be obtained with a weight limit.",
    difficulty: "Medium",
    problemLink: "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1",
    solutionLink: "",
    companies: [],
    tags: ["Dynamic Programming", "Knapsack"],
  },

  {
    topic: "Dynamic Programming",
    title: "Partition Equal Subset Sum",
    description: "Determine whether an array can be divided into two subsets with equal sum.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/partition-equal-subset-sum/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Dynamic Programming", "Subset Sum"],
  },

  {
    topic: "Dynamic Programming",
    title: "Edit Distance",
    description: "Find the minimum number of operations required to convert one string into another.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/edit-distance/",
    solutionLink: "",
    companies: ["Amazon", "Google", "Microsoft"],
    tags: ["Dynamic Programming", "String"],
  },


  // ==========================================
  // 17. TRIES - 10
  // ==========================================

  {
    topic: "Tries",
    title: "Implement Trie",
    description: "Implement a trie with insert, search and prefix operations.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/implement-trie-prefix-tree/",
    solutionLink: "",
    companies: ["Google", "Amazon"],
    tags: ["Trie", "Data Structure"],
  },

  {
    topic: "Tries",
    title: "Design Add and Search Words",
    description: "Design a data structure that supports adding and searching words with wildcards.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/design-add-and-search-words-data-structure/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Trie", "DFS"],
  },

  {
    topic: "Tries",
    title: "Word Search II",
    description: "Find all words from a dictionary that exist in a board.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/word-search-ii/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["Trie", "Backtracking"],
  },

  {
    topic: "Tries",
    title: "Replace Words",
    description: "Replace words with their shortest root from a dictionary.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/replace-words/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Trie", "String"],
  },

  {
    topic: "Tries",
    title: "Map Sum Pairs",
    description: "Implement a map that supports prefix sum queries.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/map-sum-pairs/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Trie", "Design"],
  },

  {
    topic: "Tries",
    title: "Longest Word in Dictionary",
    description: "Find the longest word that can be built one character at a time.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/longest-word-in-dictionary/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Trie", "String"],
  },

  {
    topic: "Tries",
    title: "Maximum XOR of Two Numbers",
    description: "Find the maximum XOR value of any two numbers.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/",
    solutionLink: "",
    companies: ["Google", "Amazon"],
    tags: ["Trie", "Bit Manipulation"],
  },

  {
    topic: "Tries",
    title: "Concatenated Words",
    description: "Find all words that can be formed by concatenating other dictionary words.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/concatenated-words/",
    solutionLink: "",
    companies: ["Google", "Amazon"],
    tags: ["Trie", "DFS", "Dynamic Programming"],
  },

  {
    topic: "Tries",
    title: "Search Suggestions System",
    description: "Return product suggestions for each prefix of a search word.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/search-suggestions-system/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Trie", "String"],
  },

  {
    topic: "Tries",
    title: "Stream of Characters",
    description: "Check whether the current stream suffix matches any dictionary word.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/stream-of-characters/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["Trie", "String"],
  },


  // ==========================================
  // 18. STRINGS ADVANCED - 10
  // ==========================================

  {
    topic: "Strings - Advanced",
    title: "Longest Palindromic Substring",
    description: "Find the longest palindromic substring.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/longest-palindromic-substring/",
    solutionLink: "",
    companies: ["Amazon", "Google", "Microsoft"],
    tags: ["String", "Dynamic Programming"],
  },

  {
    topic: "Strings - Advanced",
    title: "Palindromic Substrings",
    description: "Count all palindromic substrings in a string.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/palindromic-substrings/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["String", "Dynamic Programming"],
  },

  {
    topic: "Strings - Advanced",
    title: "Longest Common Prefix",
    description: "Find the longest common prefix among strings.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/longest-common-prefix/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["String"],
  },

  {
    topic: "Strings - Advanced",
    title: "Longest Common Subsequence",
    description: "Find the longest common subsequence of two strings.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/longest-common-subsequence/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["String", "Dynamic Programming"],
  },

  {
    topic: "Strings - Advanced",
    title: "Edit Distance",
    description: "Find the minimum operations needed to convert one string into another.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/edit-distance/",
    solutionLink: "",
    companies: ["Amazon", "Google", "Microsoft"],
    tags: ["String", "Dynamic Programming"],
  },

  {
    topic: "Strings - Advanced",
    title: "Minimum Window Substring",
    description: "Find the minimum substring containing all characters of another string.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/minimum-window-substring/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["String", "Sliding Window"],
  },

  {
    topic: "Strings - Advanced",
    title: "Word Break",
    description: "Determine whether a string can be segmented into dictionary words.",
    difficulty: "Medium",
    problemLink: "https://leetcode.com/problems/word-break/",
    solutionLink: "",
    companies: ["Amazon", "Google"],
    tags: ["String", "Dynamic Programming"],
  },

  {
    topic: "Strings - Advanced",
    title: "Implement strStr",
    description: "Find the first occurrence of a pattern in a string.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["String", "Pattern Matching"],
  },

  {
    topic: "Strings - Advanced",
    title: "Repeated Substring Pattern",
    description: "Determine whether a string can be constructed by repeating a substring.",
    difficulty: "Easy",
    problemLink: "https://leetcode.com/problems/repeated-substring-pattern/",
    solutionLink: "",
    companies: ["Amazon"],
    tags: ["String"],
  },

  {
    topic: "Strings - Advanced",
    title: "Regular Expression Matching",
    description: "Implement regular expression matching with . and *.",
    difficulty: "Hard",
    problemLink: "https://leetcode.com/problems/regular-expression-matching/",
    solutionLink: "",
    companies: ["Google", "Amazon", "Microsoft"],
    tags: ["String", "Dynamic Programming"],
  },
];


// ==========================================
// SEED A2Z PROBLEMS
// ==========================================

const seedA2ZProblems = async (req, res) => {
  try {
    await A2ZProblem.deleteMany({});

    const insertedProblems =
      await A2ZProblem.insertMany(problems);

    return res.status(201).json({
      success: true,
      message: "A2Z problems seeded successfully.",
      count: insertedProblems.length,
      problems: insertedProblems,
    });
  } catch (error) {
    console.error("A2Z Seed Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to seed A2Z problems.",
    });
  }
};

console.log("TOTAL A2Z PROBLEMS:", problems.length);

const topicCounts = {};

problems.forEach((problem) => {
  topicCounts[problem.topic] =
    (topicCounts[problem.topic] || 0) + 1;
});

console.log("A2Z TOPIC COUNTS:");
console.table(topicCounts);
module.exports = {
  seedA2ZProblems,
};