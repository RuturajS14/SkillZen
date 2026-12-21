const User = require("../models/User");
const CodingProgress = require("../models/CodingProgress");
const Resume = require("../models/Resume");
const DailyGoal = require("../models/DailyGoal");
const Interview = require("../models/Interview");
const Problem = require("../models/Problem");

// ==========================================
// SEED DASHBOARD
// ==========================================

const seedDashboard = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Coding Progress
    await CodingProgress.findOneAndUpdate(
      { user: user._id },
      {
        totalSolved: 47,
        easySolved: 20,
        mediumSolved: 20,
        hardSolved: 7,
        streak: 15,
      },
      { upsert: true, new: true }
    );

    // Resume
    await Resume.findOneAndUpdate(
      { user: user._id },
      {
        atsScore: 88,
        skills: [
          "React",
          "Node.js",
          "MongoDB",
          "Express",
        ],
        feedback: [
          "Improve project descriptions",
          "Add quantified achievements",
        ],
      },
      { upsert: true, new: true }
    );

    // Daily Goal
    await DailyGoal.findOneAndUpdate(
      { user: user._id },
      {
        goalProgress: 70,
        mockInterviewCompleted: true,
        codingPracticeCompleted: true,
        resumeReviewCompleted: false,
      },
      { upsert: true, new: true }
    );

    // Sample Interview
    await Interview.findOneAndUpdate(
      {
        user: user._id,
        role: "Frontend Developer",
      },
      {
        score: 91,
        status: "Completed",
        interviewDate: new Date(),
      },
      { upsert: true, new: true }
    );

    return res.json({
      success: true,
      message: "Dashboard seeded successfully",
    });
  } catch (error) {
    console.error(
      "Seed Dashboard Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// SEED CODING PROBLEMS
// ==========================================

const seedProblems = async (req, res) => {
  try {
    const problems = [
      {
        title: "Two Sum",

        description:
          "Given an array of integers and a target value, return the indices of the two numbers that add up to the target.",

        difficulty: "Easy",

        topic: "Array",

        examples: [
          {
            input:
              "nums = [2,7,11,15], target = 9",
            output: "[0,1]",
            explanation:
              "nums[0] + nums[1] = 2 + 7 = 9",
          },
        ],

        constraints: [
          "2 <= nums.length <= 10^4",
          "Each input has exactly one solution.",
          "You may not use the same element twice.",
        ],

        starterCode:
          "function twoSum(nums, target) {\n  // Write your solution here\n}",

        solution:
          "Use a hash map to store previously seen numbers and their indices.",

        companies: [
          "Google",
          "Amazon",
          "Microsoft",
        ],

        tags: [
          "Array",
          "Hash Map",
        ],
      },

      {
        title: "Reverse Linked List",

        description:
          "Given the head of a singly linked list, reverse the list and return the reversed list.",

        difficulty: "Easy",

        topic: "Linked List",

        examples: [
          {
            input:
              "head = [1,2,3,4,5]",
            output:
              "[5,4,3,2,1]",
            explanation:
              "The linked list is reversed.",
          },
        ],

        constraints: [
          "The number of nodes is between 0 and 5000.",
          "-5000 <= Node.val <= 5000",
        ],

        starterCode:
          "function reverseList(head) {\n  // Write your solution here\n}",

        solution:
          "Iterate through the linked list while maintaining previous and current pointers.",

        companies: [
          "Amazon",
          "Microsoft",
          "Apple",
        ],

        tags: [
          "Linked List",
          "Pointers",
        ],
      },

      {
        title: "Valid Parentheses",

        description:
          "Given a string containing parentheses, brackets and braces, determine whether the input string is valid.",

        difficulty: "Easy",

        topic: "Stack",

        examples: [
          {
            input:
              's = "({[]})"',
            output: "true",
            explanation:
              "Every opening bracket has the correct closing bracket.",
          },
        ],

        constraints: [
          "1 <= s.length <= 10^4",
          "s consists of parentheses, brackets and braces.",
        ],

        starterCode:
          "function isValid(s) {\n  // Write your solution here\n}",

        solution:
          "Use a stack to store opening brackets and match each closing bracket with the latest opening bracket.",

        companies: [
          "Amazon",
          "Google",
          "Meta",
        ],

        tags: [
          "Stack",
          "String",
        ],
      },

      {
        title: "Binary Search",

        description:
          "Given a sorted array of integers and a target value, return the index of the target. Return -1 if the target does not exist.",

        difficulty: "Medium",

        topic: "Searching",

        examples: [
          {
            input:
              "nums = [-1,0,3,5,9,12], target = 9",
            output: "4",
            explanation:
              "The target value 9 is located at index 4.",
          },
        ],

        constraints: [
          "1 <= nums.length <= 10^4",
          "All integers in nums are unique.",
          "nums is sorted in ascending order.",
        ],

        starterCode:
          "function search(nums, target) {\n  // Write your solution here\n}",

        solution:
          "Use two pointers representing the left and right boundaries and repeatedly check the middle element.",

        companies: [
          "Google",
          "Microsoft",
          "Amazon",
        ],

        tags: [
          "Binary Search",
          "Array",
        ],
      },

      {
        title:
          "Longest Substring Without Repeating Characters",

        description:
          "Given a string, find the length of the longest substring without repeating characters.",

        difficulty: "Medium",

        topic: "String",

        examples: [
          {
            input:
              's = "abcabcbb"',
            output: "3",
            explanation:
              'The longest substring is "abc".',
          },
        ],

        constraints: [
          "0 <= s.length <= 5 * 10^4",
          "The string contains English letters, digits, symbols and spaces.",
        ],

        starterCode:
          "function lengthOfLongestSubstring(s) {\n  // Write your solution here\n}",

        solution:
          "Use a sliding window and a set or map to track characters currently inside the window.",

        companies: [
          "Amazon",
          "Google",
          "Meta",
        ],

        tags: [
          "String",
          "Sliding Window",
        ],
      },

      {
        title: "Merge Intervals",

        description:
          "Given a collection of intervals, merge all overlapping intervals.",

        difficulty: "Medium",

        topic: "Array",

        examples: [
          {
            input:
              "intervals = [[1,3],[2,6],[8,10],[15,18]]",
            output:
              "[[1,6],[8,10],[15,18]]",
            explanation:
              "[1,3] and [2,6] overlap and are merged into [1,6].",
          },
        ],

        constraints: [
          "1 <= intervals.length <= 10^4",
          "intervals[i].length == 2",
          "0 <= start <= end",
        ],

        starterCode:
          "function merge(intervals) {\n  // Write your solution here\n}",

        solution:
          "Sort intervals by their starting position and merge an interval whenever it overlaps with the previous one.",

        companies: [
          "Google",
          "Amazon",
          "Microsoft",
        ],

        tags: [
          "Array",
          "Sorting",
          "Intervals",
        ],
      },
    ];

    // ==========================================
    // REMOVE OLD PROBLEMS
    // ==========================================

    await Problem.deleteMany({});

    // ==========================================
    // INSERT NEW PROBLEMS
    // ==========================================

    const createdProblems =
      await Problem.insertMany(problems);

    return res.status(201).json({
      success: true,
      message:
        "Coding problems seeded successfully.",
      count: createdProblems.length,
      problems: createdProblems,
    });
  } catch (error) {
    console.error(
      "Seed Problems Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to seed coding problems.",
    });
  }
};

// ==========================================
// EXPORT
// ==========================================

module.exports = {
  seedDashboard,
  seedProblems,
};