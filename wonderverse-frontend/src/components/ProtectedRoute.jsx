import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import { Orbit } from "lucide-react";

export default function ProtectedRoute({ children }) {
  const {
    user,
    loading,
    authError,
    isAuthenticated,
  } = useAuth();

  const location = useLocation();

  if (loading) {
    return (
      <div className="loading-screen">
        <Orbit size={60} className="spin" />

        <h2>WonderVerse</h2>

        <p>Preparing your universe...</p>
      </div>
    );
  }

  if (authError) {
    return (
      <div className="loading-screen">
        <p>{authError}</p>

        <button
          className="primary-button"
          onClick={() => window.location.reload()}
        >
          Retry connection
        </button>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  if (
    !user.onboardingCompleted &&
    location.pathname !== "/onboarding"
  ) {
    return <Navigate to="/onboarding" replace />;
  }

  return children;
}