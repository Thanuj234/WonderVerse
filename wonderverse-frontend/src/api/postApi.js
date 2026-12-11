import api from "./api";

export const createPost = async (data) => {
  const response = await api.post("/posts", data);
  return response.data;
};

export const getFeed = async (
  world = "",
  page = 0,
  size = 10
) => {

  const params = { page, size };

  if (world) {
    params.world = world;
  }

  const response = await api.get("/posts", {
    params,
  });

  return response.data;
};

export const getPost = async (id) => {
  const response = await api.get(`/posts/${id}`);
  return response.data;
};

export const getUserPosts = async (
  username,
  page = 0
) => {

  const response = await api.get(
    `/posts/user/${encodeURIComponent(username)}`,
    {
      params: { page, size: 10 },
    }
  );

  return response.data;
};

export const updatePost = async (id, data) => {
  const response = await api.put(
    `/posts/${id}`,
    data
  );

  return response.data;
};

export const deletePost = async (id) => {
  await api.delete(`/posts/${id}`);
};