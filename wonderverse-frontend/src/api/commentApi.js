import api from "./api";

// Create a comment

export const createComment = async (
  postId,
  content
) => {

  const response = await api.post(
    `/posts/${postId}/comments`,
    { content }
  );

  return response.data;
};

// Retrieve comments

export const getComments = async (
  postId,
  page = 0,
  size = 10
) => {

  const response = await api.get(
    `/posts/${postId}/comments`,
    {
      params: { page, size },
    }
  );

  return response.data;
};

// Retrieve comment count

export const getCommentCount = async (postId) => {

  const response = await api.get(
    `/posts/${postId}/comments/count`
  );

  return response.data;
};

// Update a comment

export const updateComment = async (
  postId,
  commentId,
  content
) => {

  const response = await api.put(
    `/posts/${postId}/comments/${commentId}`,
    { content }
  );

  return response.data;
};

// Delete a comment

export const deleteComment = async (
  postId,
  commentId
) => {

  await api.delete(
    `/posts/${postId}/comments/${commentId}`
  );
};