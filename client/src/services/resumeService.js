import API from "./api";

// ==========================================
// GET RESUME
// ==========================================

export const getResume = async () => {
  const response = await API.get("/resume");

  return response.data;
};

// ==========================================
// SAVE RESUME
// ==========================================

export const saveResume = async (resumeData) => {
  const response = await API.post(
    "/resume",
    resumeData
  );

  return response.data;
};

// ==========================================
// ANALYZE RESUME
// ==========================================

export const analyzeResume = async (file) => {
  const formData = new FormData();

  formData.append("resume", file);

  const response = await API.post(
    "/resume/analyze",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};