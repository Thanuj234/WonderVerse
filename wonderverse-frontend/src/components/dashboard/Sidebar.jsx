
import { useEffect } from "react";

import {
  Link,
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  Orbit,
  House,
  Globe,
  Compass,
  Brain,
  Smile,
  Users,
  Palette,
  BookOpen,
  Bookmark,
  Settings,
  LogOut,
  MessageCircle,
  Plus,
} from "lucide-react";

import Avatar from "../Avatar";
import { useAuth } from "../../context/AuthContext";

import "../../styles/dashboardRedesign.css";

export const worlds = [
  {
    value: "EXPLORE",
    name: "Explore World",
    icon: Globe,
    color: "#38BDF8",
    description: "Discover cultures and countries",
    route: "/explore",
  },
  {
    value: "ADVENTURE",
    name: "Adventure World",
    icon: Compass,
    color: "#4ADE80",
    description: "Experience real-life adventures",
    route: "/adventure",
  },
  {
    value: "CURIOSITY",
    name: "Curiosity World",
    icon: Brain,
    color: "#A78BFA",
    description: "Discover fascinating knowledge",
    route: "/curiosity",
  },
  {
    value: "JOY",
    name: "Joy World",
    icon: Smile,
    color: "#FBBF24",
    description: "Find happiness in little moments",
    route: "/joy",
  },
  {
    value: "CONNECT",
    name: "Connect World",
    icon: Users,
    color: "#2DD4BF",
    description: "Build meaningful connections",
    route: "/connect",
  },
  {
    value: "CREATIVE",
    name: "Creative World",
    icon: Palette,
    color: "#F472B6",
    description: "Express your imagination",
    route: "/creative",
  },
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search);

  const isMessages =
    location.pathname === "/messages" ||
    (
      location.pathname === "/connect" &&
      params.get("tab") === "MESSAGES"
    );

  const xp = Math.max(0, Number(user?.xp) || 0);
  const level = Math.floor(xp / 100) + 1;
  const progress = xp % 100;

  const navClass = ({ isActive }) =>
    `wv-nav-item ${isActive ? "active" : ""}`;

  const focusComposer = () => {
    const composer = document.getElementById(
      "create-experience"
    );

    if (composer) {
      composer.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      composer.querySelector("textarea")?.focus({
        preventScroll: true,
      });
    }
  };

  useEffect(() => {
    if (
      location.pathname === "/home" &&
      location.hash === "#create-experience"
    ) {
      focusComposer();
    }
  }, [location.pathname, location.hash]);

  const handleCreate = () => {
    if (location.pathname === "/home") {
      focusComposer();
    } else {
      navigate("/home#create-experience");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="wv-sidebar wvr-sidebar">

      <Link to="/home" className="wv-brand">

        <Orbit size={29} color="#A78BFA" />

        <span>
          Wonder<span className="gradient-text">Verse</span>
        </span>

      </Link>

      <button
        className="wvr-create-button"
        onClick={handleCreate}
      >
        <Plus size={19} />
        Create
      </button>

      <div className="wvr-sidebar-navigation">

        <div className="wv-nav-section">

          <NavLink
            to="/home"
            end
            className={navClass}
          >
            <House size={20} />
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/passport"
            className={navClass}
          >
            <BookOpen size={20} />
            <span>Life Passport</span>
          </NavLink>

        </div>

        <div className="wv-nav-section">

          <small className="wv-nav-label">
            WORLDS
          </small>

          {worlds.map(world => {
            const Icon = world.icon;

            return (
              <NavLink
                key={world.value}
                to={world.route}
                className={({ isActive }) =>
                  `wv-nav-item ${
                    isActive &&
                    !(world.value === "CONNECT" && isMessages)
                      ? "active"
                      : ""
                  }`
                }
                style={{
                  "--world-color": world.color,
                }}
              >
                <Icon size={20} />
                <span>{world.name}</span>
              </NavLink>
            );
          })}

        </div>

        <div className="wv-nav-section">

          <small className="wv-nav-label">
            PERSONAL
          </small>

          <Link
            to="/connect?tab=MESSAGES"
            className={`wv-nav-item ${
              isMessages ? "active" : ""
            }`}
          >
            <MessageCircle size={20} />
            <span>Messages</span>
          </Link>

          <NavLink
            to="/saved"
            className={navClass}
          >
            <Bookmark size={20} />
            <span>Saved posts</span>
          </NavLink>

          <NavLink
            to="/settings"
            className={navClass}
          >
            <Settings size={20} />
            <span>Settings</span>
          </NavLink>

          <button
            className="wv-nav-item"
            onClick={handleLogout}
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>

        </div>

      </div>

      {/* Bottom profile and progress */}

      <div className="wvr-sidebar-bottom">

        <Link
          to="/passport"
          className="wvr-sidebar-progress"
        >

          <div className="wvr-progress-label">
            <span>Level {level}</span>
            <span>{xp} XP</span>
          </div>

          <div
            className="wvr-progress-track"
            role="progressbar"
            aria-label="Level progress"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div style={{ width: `${progress}%` }} />
          </div>

          <small>
            {100 - progress} XP to Level {level + 1}
          </small>

        </Link>

        <Link
          to="/profile"
          className="wvr-sidebar-profile"
        >

          <Avatar
            name={user?.fullName}
            image={user?.profileImageUrl}
            size={42}
          />

          <div>
            <strong>{user?.fullName}</strong>
            <small>@{user?.username}</small>
          </div>

        </Link>

      </div>

    </aside>
  );
}
