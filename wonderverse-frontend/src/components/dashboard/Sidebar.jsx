import {
  NavLink,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  Orbit,
  Home,
  Globe,
  Compass,
  Brain,
  Smile,
  Users,
  Palette,
  Award,
  Bookmark,
  User,
  Settings,
  LogOut,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

export const worlds = [
  {
    value: "EXPLORE",
    name: "Explore",
    icon: Globe,
    color: "#38BDF8",
    description: "Discover cultures and destinations",
    path: "/explore",
  },
  {
    value: "ADVENTURE",
    name: "Adventure",
    icon: Compass,
    color: "#4ADE80",
    description: "Experience real-world adventures",
    path: "/adventure",
  },
  {
    value: "CURIOSITY",
    name: "Curiosity",
    icon: Brain,
    color: "#A78BFA",
    description: "Discover something new",
  },
  {
    value: "JOY",
    name: "Joy",
    icon: Smile,
    color: "#FBBF24",
    description: "Play, smile and enjoy",
  },
  {
    value: "CONNECT",
    name: "Connect",
    icon: Users,
    color: "#2DD4BF",
    description: "Meet people and build connections",
  },
  {
    value: "CREATIVE",
    name: "Creative",
    icon: Palette,
    color: "#F472B6",
    description: "Express your imagination",
  },
];

export default function Sidebar({
  selectedWorld = "",
  onSelectWorld,
}) {
  const { logout } = useAuth();

  const navigate = useNavigate();

  const location = useLocation();

  const isHome = location.pathname === "/home";

  const handleHome = () => {
    if (isHome) {
      onSelectWorld?.("");
    } else {
      navigate("/home");
    }
  };

  const handleWorldClick = (world) => {
    // Dedicated experience world pages
    if (world.path) {
      navigate(world.path);
      return;
    }

    // Worlds without dedicated pages yet
    if (isHome) {
      onSelectWorld?.(world.value);
    } else {
      navigate("/home");
    }
  };

  const handleLogout = async () => {
    await logout();

    navigate("/login", {
      replace: true,
    });
  };

  const navClass = ({ isActive }) =>
    `wv-nav-item ${isActive ? "active" : ""}`;

  return (
    <aside className="wv-sidebar">

      {/* WonderVerse Logo */}

      <Link
        to="/home"
        className="wv-brand"
      >
        <Orbit
          size={32}
          color="#A78BFA"
        />

        <span>WonderVerse</span>
      </Link>

      {/* Main Navigation */}

      <div className="wv-nav-label">
        MAIN MENU
      </div>

      <button
        type="button"
        className={`wv-nav-item ${
          isHome && !selectedWorld
            ? "active"
            : ""
        }`}
        onClick={handleHome}
      >
        <Home size={20} />

        <span>Home</span>
      </button>

      {/* Experience Worlds */}

      <div className="wv-nav-label">
        EXPERIENCE WORLDS
      </div>

      {worlds.map((world) => {
        const Icon = world.icon;

        const isActive = world.path
          ? location.pathname === world.path ||
            location.pathname.startsWith(
              `${world.path}/`
            )
          : isHome &&
            selectedWorld === world.value;

        return (
          <button
            key={world.value}
            type="button"
            className={`wv-nav-item ${
              isActive ? "active" : ""
            }`}
            onClick={() =>
              handleWorldClick(world)
            }
          >
            <Icon
              size={20}
              style={{
                color: world.color,
              }}
            />

            <span>
              {world.name} World
            </span>
          </button>
        );
      })}

      {/* Personal Universe */}

      <div className="wv-nav-label">
        MY UNIVERSE
      </div>

      <NavLink
        to="/passport"
        className={navClass}
      >
        <Award
          size={20}
          color="#FBBF24"
        />

        <span>Life Passport</span>
      </NavLink>

      <NavLink
        to="/saved"
        className={navClass}
      >
        <Bookmark size={20} />

        <span>Saved Experiences</span>
      </NavLink>

      <NavLink
        to="/profile"
        className={navClass}
      >
        <User size={20} />

        <span>My Profile</span>
      </NavLink>

      <button
        type="button"
        className="wv-nav-item"
        disabled
        title="Settings coming soon"
      >
        <Settings size={20} />

        <span>Settings</span>
      </button>

      {/* Logout */}

      <button
        type="button"
        className="wv-nav-item wv-logout"
        onClick={handleLogout}
      >
        <LogOut size={20} />

        <span>Logout</span>
      </button>

    </aside>
  );
}