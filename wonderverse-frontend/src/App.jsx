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

import Adventure from "./pages/Adventure";
import LifePassport from "./pages/LifePassport";
import ExploreWorld from "./pages/ExploreWorld";

import CountryDetails from "./pages/CountryDetails";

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

        <Route
          path="/"
          element={<Landing />}
        />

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
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile/:username"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/saved"
          element={
            <ProtectedRoute>
              <Saved />
            </ProtectedRoute>
          }
        />

        <Route
          path="/adventure"
          element={
            <ProtectedRoute>
              <Adventure />
            </ProtectedRoute>
          }
        />
        <Route
  path="/passport"
  element={
    <ProtectedRoute>
      <LifePassport />
    </ProtectedRoute>
  }
/>
<Route
  path="/explore"
  element={
    <ProtectedRoute>
      <ExploreWorld />
    </ProtectedRoute>
  }
/>

<Route
  path="/explore/:countryCode"
  element={
    <ProtectedRoute>
      <CountryDetails />
    </ProtectedRoute>
  }
/>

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