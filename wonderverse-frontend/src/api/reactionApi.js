import api from "./api";

// Retrieve reaction summary

export const getReactions = async (postId) => {

  const response = await api.get(
    `/posts/${postId}/reactions`
  );

  return response.data;
};

// Add or change reaction

export const addReaction = async (
  postId,
  type
) => {

  const response = await api.put(
    `/posts/${postId}/reactions`,
    null,
    {
      params: { type },
    }
  );

  return response.data;
};

// Remove reaction

export const removeReaction = async (
  postId
) => {

  const response = await api.delete(
    `/posts/${postId}/reactions`
  );

  return response.data;
};