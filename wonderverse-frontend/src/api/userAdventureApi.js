import api from "./api";

export const startAdventure = async (questId) => {

  const response = await api.post(
    `/user-adventures/start/${questId}`
  );

  return response.data;
};

export const getMyAdventures = async (status = "") => {

  const response = await api.get(
    "/user-adventures/me",
    {
      params: status ? { status } : {},
    }
  );

  return response.data;
};

export const getMyAdventure = async (adventureId) => {

  const response = await api.get(
    `/user-adventures/${adventureId}`
  );

  return response.data;
};

export const completeAdventure = async (
  adventureId,
  data
) => {

  const response = await api.put(
    `/user-adventures/${adventureId}/complete`,
    data
  );

  return response.data;
};

export const cancelAdventure = async (adventureId) => {

  const response = await api.put(
    `/user-adventures/${adventureId}/cancel`
  );

  return response.data;
};