import api from "./api";

export const getMyProfile = async () => {

  const response = await api.get("/profile/me");

  return response.data;
};

export const updateMyProfile = async (data) => {

  const response = await api.put(
    "/profile/me",
    data
  );

  return response.data;
};

export const getUserProfile = async (username) => {

  const response = await api.get(
    `/profile/user/${encodeURIComponent(username)}`
  );

  return response.data;
};

export const searchUsers = async (keyword) => {

  const response = await api.get(
    "/profile/search",
    {
      params: { keyword },
    }
  );

  return response.data;
};