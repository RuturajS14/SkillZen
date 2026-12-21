import api from "./api";

export const generateInterview = async (role, difficulty) => {
  const { data } = await api.post("/interview/generate", {
    role,
    difficulty,
  });

  return data;
};

export const evaluateInterviewAnswer = async (
  question,
  answer
) => {
  const { data } = await api.post("/interview/evaluate", {
    question,
    answer,
  });

  return data;
};

export const saveInterview = async (
  role,
  difficulty,
  questions,
  score
) => {
  const { data } = await api.post("/interview/save", {
    role,
    difficulty,
    questions,
    score,
  });

  return data;
};