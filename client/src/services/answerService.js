import api from "./api";

export const checkAnswer = (question, answer) => {
  return api.post("/answer", {
    question,
    answer,
  });
};