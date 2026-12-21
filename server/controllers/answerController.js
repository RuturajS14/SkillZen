const ai = require("../config/gemini");

const checkAnswer = async (req, res) => {
  try {
    const { question, answer } = req.body;

    const prompt = `
You are an interviewer.

Question:
${question}

Candidate Answer:
${answer}

Give feedback in JSON:

{
 "score":90,
 "feedback":"....",
 "improvement":"...."
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-flash-latest",
      contents: prompt,
    });

    const text = response.text.replace(/```json|```/g, "").trim();

    res.json({
      success: true,
      result: JSON.parse(text),
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  checkAnswer,
};