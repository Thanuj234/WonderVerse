import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://localhost:8080/api",

  headers: {
    "Content-Type": "application/json",
  },

  timeout: 15000,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("wonderverse_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,

  (error) => {
    const url = error.config?.url || "";

    const isAuthRequest =
      url === "/auth/login" ||
      url === "/auth/register";

    if (
      error.response?.status === 401 &&
      !isAuthRequest
    ) {
      localStorage.removeItem("wonderverse_token");

      window.dispatchEvent(
        new Event("wonderverse:unauthorized")
      );
    }

    return Promise.reject(error);
  }
);

export default api;