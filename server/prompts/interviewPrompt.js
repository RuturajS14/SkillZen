const interviewPrompt = (role, difficulty) => `
You are an expert technical interviewer.

Generate exactly 5 interview questions.

Role: ${role}

Difficulty: ${difficulty}

Rules:
- Return ONLY a JSON array.
- No markdown.
- No explanation.
- Questions should be concise.
- Include technical and behavioral questions.

Example:

[
  "What is React?",
  "Explain Virtual DOM.",
  "What are React Hooks?",
  "Describe a challenging bug you fixed.",
  "How do you optimize React performance?"
]
`;

module.exports = interviewPrompt;