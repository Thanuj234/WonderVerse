import {
  Globe,
  Compass,
  Brain,
  Smile,
  Users,
  Palette,
  Award,
  LogOut,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import Logo from "../components/Logo";
import { Link } from "react-router-dom";

import { UserCircle } from "lucide-react";

const worlds = [
  {
    name: "Explore World",
    icon: Globe,
    color: "#38BDF8",
  },
  {
    name: "Adventure World",
    icon: Compass,
    color: "#4ADE80",
  },
  {
    name: "Curiosity World",
    icon: Brain,
    color: "#A78BFA",
  },
  {
    name: "Joy World",
    icon: Smile,
    color: "#FBBF24",
  },
  {
    name: "Connect World",
    icon: Users,
    color: "#2DD4BF",
  },
  {
    name: "Creative World",
    icon: Palette,
    color: "#F472B6",
  },
];

export default function Home() {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();

    navigate("/login", { replace: true });
  };

  return (
    <main className="landing-page">
      <nav className="landing-nav">
        <Logo />
         <Link to="/profile" className="profile-nav-button">
  <UserCircle size={22} />
  <span>My Profile</span>
</Link>
        <button
          className="secondary-button"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          Logout
        </button>
      </nav>

      <section className="landing-hero">
        <span className="small-tag">
          YOUR PERSONAL UNIVERSE
        </span>

        <h1>
          Hello,{" "}
          <span className="gradient-text">
            {user?.fullName}
          </span>
        </h1>

        <p>
          What would you like to experience today?
        </p>

        <div className="xp-display">
          <Award size={24} />
          {user?.xp ?? 0} XP
        </div>
      </section>

      <section className="world-section">
        <div className="landing-world-grid">
          {worlds.map((world) => {
            const Icon = world.icon;

            return (
              <article
                key={world.name}
                className="landing-world-card"
                style={{
                  "--world-color": world.color,
                }}
              >
                <Icon size={36} />

                <h3>{world.name}</h3>

                <p>Coming in the next modules.</p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}