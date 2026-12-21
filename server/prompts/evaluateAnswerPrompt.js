const evaluateAnswerPrompt = (question, answer) => {
  return `
You are an expert technical interviewer.

Question:
${question}

Candidate Answer:
${answer}

Evaluate the answer.

Return ONLY valid JSON.

{
  "score": 8,
  "feedback":"...",
  "improvement":"...",
  "idealAnswer":"..."
}
`;
};

module.exports = evaluateAnswerPrompt;