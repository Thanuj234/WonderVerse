import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  registerUser,
  loginUser,
  getCurrentUser,
  otpLogin,
} from "../api/AuthApi";


const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  const [authError, setAuthError] = useState("");

  useEffect(() => {
    const handleUnauthorized = () => {
      setUser(null);
    };

    const handleStorage = (event) => {
      if (
        event.key === "wonderverse_token" &&
        !event.newValue
      ) {
        setUser(null);
      }
    };

    window.addEventListener(
      "wonderverse:unauthorized",
      handleUnauthorized
    );

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener(
        "wonderverse:unauthorized",
        handleUnauthorized
      );

      window.removeEventListener(
        "storage",
        handleStorage
      );
    };
  }, []);

  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem(
        "wonderverse_token"
      );

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const currentUser = await getCurrentUser();

        setUser(currentUser);
      } catch (error) {
        if (error.response?.status === 401) {
          localStorage.removeItem(
            "wonderverse_token"
          );
        } else {
          setAuthError(
            "Unable to connect to WonderVerse. Please retry."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const saveSession = (data) => {
    localStorage.setItem(
      "wonderverse_token",
      data.token
    );

    setUser(data.user);

    setAuthError("");

    return data.user;
  };

  const register = async (formData) => {
    const data = await registerUser(formData);

    return saveSession(data);
  };

  const login = async (credentials) => {
    const data = await loginUser(credentials);

    return saveSession(data);
  };

  const logout = () => {
    localStorage.removeItem("wonderverse_token");

    setUser(null);

    setAuthError("");
  };

  const refreshUser = async () => {
    const currentUser = await getCurrentUser();

    setUser(currentUser);

    return currentUser;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authError,
        isAuthenticated: Boolean(user),
        register,
        loginWithOtp: async (email, otp) => saveSession(await otpLogin(email, otp)),
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}