import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { MotionConfig } from "framer-motion";

import { Toaster } from "react-hot-toast";

import Landing from "./pages/Landing";

import Login from "./pages/auth/Login";

import Register from "./pages/auth/Register";

import Onboarding from "./pages/auth/Onboarding";

import Home from "./pages/Home";

import ProtectedRoute from "./components/ProtectedRoute";

import { useAuth } from "./context/AuthContext";
import Profile from "./pages/Profile";

function GuestRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        Preparing your universe...
      </div>
    );
  }

  if (user) {
    return (
      <Navigate
        to={
          user.onboardingCompleted
            ? "/home"
            : "/onboarding"
        }
        replace
      />
    );
  }

  return children;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: "#1E2338",
            color: "#F8FAFC",
            border: "1px solid #30354C",
            borderRadius: "12px",
          },
          success: {
            iconTheme: {
              primary: "#2DD4BF",
              secondary: "#101323",
            },
          },
        }}
      />

      <Routes>
        <Route path="/" element={<Landing />} />

        <Route
          path="/login"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />

        <Route
          path="/register"
          element={
            <GuestRoute>
              <Register />
            </GuestRoute>
          }
        />

        <Route
          path="/onboarding"
          element={
            <ProtectedRoute>
              <Onboarding />
            </ProtectedRoute>
          }
        />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
  path="/profile"
  element={<Profile />}
/>

<Route
  path="/profile/:username"
  element={<Profile />}
/>

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </MotionConfig>
  );
}