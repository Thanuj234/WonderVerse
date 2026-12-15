import api from "./api";

export const registerUser = async (userData) => {
  const response = await api.post(
    "/auth/register",
    userData
  );

  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post(
    "/auth/login",
    credentials
  );

  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");

  return response.data;
};
export async function sendOtp(email,purpose){return (await api.post("/auth/otp/send",{email,purpose})).data;}
export async function otpLogin(email,otp){return (await api.post("/auth/otp/login",{email,otp})).data;}
export async function resetPassword(email,otp,password){return (await api.post("/auth/otp/reset",{email,otp,password})).data;}
