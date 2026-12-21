const A2ZTopic = require("../models/A2ZTopic");

// ==========================================
// STRIVER A2Z TOPICS
// ==========================================

const a2zTopics = [
  {
    sectionNumber: 1,
    title: "Learn the Basics",
    slug: "basics",
    description:
      "Learn programming basics, time complexity, basic mathematics, and fundamental problem-solving.",
    totalProblems: 10,
  },

  {
    sectionNumber: 2,
    title: "Learn Important Sorting Techniques",
    slug: "sorting",
    description:
      "Learn important sorting algorithms and understand their time and space complexity.",
    totalProblems: 10,
  },

  {
    sectionNumber: 3,
    title: "Solve Problems on Arrays",
    slug: "arrays",
    description:
      "Practice array problems from easy to medium and hard levels.",
    totalProblems: 10,
  },

  {
    sectionNumber: 4,
    title: "Binary Search",
    slug: "binary-search",
    description:
      "Learn binary search on one-dimensional arrays, two-dimensional arrays, and search spaces.",
    totalProblems: 10,
  },

  {
    sectionNumber: 5,
    title: "Strings",
    slug: "strings-basic-medium",
    description:
      "Solve basic and medium-level string problems.",
    totalProblems: 10,
  },

  {
    sectionNumber: 6,
    title: "Learn Linked List",
    slug: "linked-list",
    description:
      "Learn singly linked lists, doubly linked lists, and medium-to-hard linked list problems.",
    totalProblems: 10,
  },

  {
    sectionNumber: 7,
    title: "Recursion",
    slug: "recursion",
    description:
      "Learn recursion pattern-wise and solve recursive problems.",
    totalProblems: 10,
  },

  {
    sectionNumber: 8,
    title: "Bit Manipulation",
    slug: "bit-manipulation",
    description:
      "Learn bit manipulation concepts and solve bit manipulation problems.",
    totalProblems: 10,
  },

  {
    sectionNumber: 9,
    title: "Stack and Queues",
    slug: "stack-queues",
    description:
      "Learn stacks, queues, infix-prefix-postfix expressions, monotonic stacks, and implementation.",
    totalProblems: 10,
  },

  {
    sectionNumber: 10,
    title: "Sliding Window & Two Pointer",
    slug: "sliding-window-two-pointer",
    description:
      "Solve combined sliding window and two-pointer problems.",
    totalProblems: 10,
  },

  {
    sectionNumber: 11,
    title: "Heaps",
    slug: "heaps",
    description:
      "Learn heaps and solve medium and hard heap problems.",
    totalProblems: 10,
  },

  {
    sectionNumber: 12,
    title: "Greedy Algorithms",
    slug: "greedy",
    description:
      "Learn greedy algorithms and solve easy, medium, and hard problems.",
    totalProblems: 10,
  },

  {
    sectionNumber: 13,
    title: "Binary Trees",
    slug: "binary-trees",
    description:
      "Learn binary tree traversals and solve medium and hard tree problems.",
    totalProblems: 10,
  },

  {
    sectionNumber: 14,
    title: "Binary Search Trees",
    slug: "binary-search-trees",
    description:
      "Learn BST concepts and solve binary search tree problems.",
    totalProblems: 10,
  },

  {
    sectionNumber: 15,
    title: "Graphs",
    slug: "graphs",
    description:
      "Learn graph concepts, traversals, shortest paths, and graph algorithms.",
    totalProblems: 10,
  },

  {
    sectionNumber: 16,
    title: "Dynamic Programming",
    slug: "dynamic-programming",
    description:
      "Learn DP patterns and solve dynamic programming problems.",
    totalProblems: 10,
  },

  {
    sectionNumber: 17,
    title: "Tries",
    slug: "tries",
    description:
      "Learn trie data structures and solve trie problems.",
    totalProblems: 10,
  },

  {
    sectionNumber: 18,
    title: "Strings - Advanced",
    slug: "strings-advanced",
    description:
      "Practice advanced string algorithms and problems.",
    totalProblems: 10,
  },
];

// ==========================================
// SEED A2Z TOPICS
// ==========================================

const seedA2ZTopics = async (req, res) => {
  try {
    await A2ZTopic.deleteMany({});

    const topics =
      await A2ZTopic.insertMany(
        a2zTopics
      );

    return res.status(201).json({
      success: true,
      message:
        "Striver A2Z topics seeded successfully.",
      count: topics.length,
      topics,
    });
  } catch (error) {
    console.error(
      "A2Z Seed Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to seed A2Z topics.",
    });
  }
};

// ==========================================
// GET A2Z TOPICS
// ==========================================

const getA2ZTopics = async (
  req,
  res
) => {
  try {
    const topics =
      await A2ZTopic.find()
        .sort({
          sectionNumber: 1,
        });

    return res.status(200).json({
      success: true,
      count: topics.length,
      topics,
    });
  } catch (error) {
    console.error(
      "Get A2Z Topics Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to fetch A2Z topics.",
    });
  }
};

module.exports = {
  seedA2ZTopics,
  getA2ZTopics,
};