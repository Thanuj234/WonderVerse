import api from "./api";

const BASE = "/curiosity/quiz";

export const getQuizQuestions = async category => {

  const response = await api.get(
    `${BASE}/questions`,
    {
      params: { category },
    }
  );

  return response.data;
};

export const submitQuiz = async (
  category,
  answers
) => {

  const response = await api.post(
    `${BASE}/submit`,
    {
      category,
      answers,
    }
  );

  return response.data;
};

export const getQuizHistory = async () => {

  const response = await api.get(
    `${BASE}/history`
  );

  return response.data;
};