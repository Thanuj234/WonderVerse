import api from "./api";

// Retrieve all adventures

export const getAllAdventures = async () => {

  const response = await api.get(
    "/adventures"
  );

  return response.data;
};

// Retrieve a single adventure

export const getAdventure = async (questId) => {

  const response = await api.get(
    `/adventures/${questId}`
  );

  return response.data;
};

// Generate personalized adventures

export const recommendAdventures = async (data) => {

  const response = await api.post(
    "/adventures/recommend",
    data
  );

  return response.data;
};