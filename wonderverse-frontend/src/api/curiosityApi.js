import api from "./api";

export const getKnowledgeTopics = async (
  category = "",
  keyword = ""
) => {

  const params = {};

  if (category) {
    params.category = category;
  }

  if (keyword.trim()) {
    params.keyword = keyword.trim();
  }

  const response = await api.get(
    "/curiosity/topics",
    { params }
  );

  return response.data;
};

export const getKnowledgeTopic = async (slug) => {

  const response = await api.get(
    `/curiosity/topics/${encodeURIComponent(slug)}`
  );

  return response.data;
};

export const getDailyDiscovery = async () => {

  const response = await api.get(
    "/curiosity/daily"
  );

  return response.data;
};

export const getRelatedTopics = async (slug) => {

  const response = await api.get(
    `/curiosity/topics/${encodeURIComponent(slug)}/related`
  );

  return response.data;
};

export const getTopicCategories = async () => {

  const response = await api.get(
    "/curiosity/categories"
  );

  return response.data;
};