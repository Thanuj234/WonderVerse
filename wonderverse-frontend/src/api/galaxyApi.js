import api from "./api";

export const getKnowledgeGalaxy = async () => {

  const response = await api.get(
    "/curiosity/galaxy"
  );

  return response.data;
};