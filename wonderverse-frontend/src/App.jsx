import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { MotionConfig } from "framer-motion";

import { Toaster } from "react-hot-toast";

import { useAuth } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";

import Landing from "./pages/Landing";

import Login from "./pages/auth/Login";

import Register from "./pages/auth/Register";

import Onboarding from "./pages/auth/Onboarding";

import Home from "./pages/Home";

import Profile from "./pages/Profile";

import Saved from "./pages/Saved";

// Prevent logged-in users from accessing login/register

function GuestRoute({ children }) {

  const { user, loading } = useAuth();

  if (loading) {

    return (

      <div className="loading-screen">

        Loading WonderVerse...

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
          style: {
            background: "#1E2338",
            color: "#F8FAFC",
            border: "1px solid #30354C",
            borderRadius: "12px",
          },
        }}
      />

      <Routes>

        {/* Public landing page */}

        <Route
          path="/"
          element={<Landing />}
        />

        {/* Authentication */}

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

        {/* Onboarding */}

        <Route
          path="/onboarding"
          element={
            <ProtectedRoute>
              <Onboarding />
            </ProtectedRoute>
          }
        />

        {/* Main dashboard */}

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        {/* Own profile */}

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Other user profile */}

        <Route
          path="/profile/:username"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* New Saved Experiences route */}

        <Route
          path="/saved"
          element={
            <ProtectedRoute>
              <Saved />
            </ProtectedRoute>
          }
        />

        {/* Invalid route */}

        <Route
          path="*"
          element={
            <Navigate to="/" replace />
          }
        />

      </Routes>

    </MotionConfig>

  );
}