import api from "./api";

export const getMyPassport = async () => {

  const response = await api.post(
    "/passport/me"
  );

  return response.data;
};