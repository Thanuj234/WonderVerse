import { Sparkles, LogOut } from "lucide-react";

import { Navigate, useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";

import Logo from "../../components/Logo";

export default function Onboarding() {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  if (user?.onboardingCompleted) {
    return <Navigate to="/home" replace />;
  }

  const handleLogout = () => {
    logout();

    toast.success("Logged out successfully");

    navigate("/login", { replace: true });
  };

  return (
    <main className="welcome-page">
      <Logo />

      <section className="welcome-card">
        <Sparkles
          size={55}
          color="#A78BFA"
        />

        <span className="small-tag">
          YOUR JOURNEY BEGINS
        </span>

        <h1>
          Welcome, {user?.fullName}!
        </h1>

        <p>
          Your WonderVerse account has been
          successfully created.
        </p>

        <div className="profile-summary">
          <p>
            Username: @{user?.username}
          </p>

          <p>
            Experience points: {user?.xp ?? 0} XP
          </p>

          <p>
            Account role: {user?.role}
          </p>
        </div>

        <p className="muted-text">
          Personalized onboarding is our next
          development module.
        </p>

        <button
          className="secondary-button"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          Logout
        </button>
      </section>
    </main>
  );
}