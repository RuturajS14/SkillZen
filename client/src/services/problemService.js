import API from "./api";

// Get all coding problems
export const getProblems = async () => {
  const response = await API.get("/problems");

  return response.data;
};

// Get single coding problem
export const getProblemById = async (id) => {
  const response = await API.get(`/problems/${id}`);

  return response.data;
};