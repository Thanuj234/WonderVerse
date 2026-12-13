import api from "./api";

// Save a post

export const savePost = async (postId) => {

  const response = await api.put(
    `/bookmarks/${postId}`
  );

  return response.data;
};

// Remove saved post

export const unsavePost = async (postId) => {

  const response = await api.delete(
    `/bookmarks/${postId}`
  );

  return response.data;
};

// Check bookmark status

export const getBookmarkStatus = async (postId) => {

  const response = await api.get(
    `/bookmarks/${postId}/status`
  );

  return response.data;
};

// Retrieve saved posts

export const getSavedPosts = async (
  world = "",
  page = 0,
  size = 10
) => {

  const params = {
    page,
    size,
  };

  if (world) {

    params.world = world;
  }

  const response = await api.get(
    "/bookmarks",
    { params }
  );

  return response.data;
};

// Retrieve total saved posts

export const getSavedCount = async () => {

  const response = await api.get(
    "/bookmarks/count"
  );

  return response.data;
};