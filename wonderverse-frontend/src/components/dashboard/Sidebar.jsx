import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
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
  UserCircle,
  BookOpen,
  Bookmark,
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
    description: "Discover cultures and places",
  },

  {
    value: "ADVENTURE",
    name: "Adventure",
    icon: Compass,
    color: "#4ADE80",
    description: "Experience real-world quests",
  },

  {
    value: "CURIOSITY",
    name: "Curiosity",
    icon: Brain,
    color: "#A78BFA",
    description: "Learn something fascinating",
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
    description: "Build meaningful connections",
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

  const location = useLocation();

  const navigate = useNavigate();

  const isHome = location.pathname === "/home";

  const handleWorld = (world) => {

    if (isHome && onSelectWorld) {

      onSelectWorld(world);

    } else {

      navigate(

        world

          ? `/home?world=${world}`

          : "/home"
      );
    }
  };

  const handleLogout = () => {

    logout();

    navigate("/login", {
      replace: true,
    });
  };

  return (

    <aside className="wv-sidebar">

      {/* Brand */}

      <Link
        to="/home"
        className="wv-brand"
      >

        <Orbit
          size={30}
          color="#A78BFA"
        />

        <span>WonderVerse</span>

      </Link>

      {/* Main navigation */}

      <div className="wv-nav-label">

        MENU

      </div>

      <button
        type="button"
        className={`wv-nav-item ${
          isHome && !selectedWorld
            ? "active"
            : ""
        }`}
        onClick={() => handleWorld("")}
      >

        <House size={20} />

        <span>Home</span>

      </button>

      {/* Six experience worlds */}

      <div className="wv-nav-label">

        EXPERIENCE WORLDS

      </div>

      {worlds.map((world) => {

        const Icon = world.icon;

        return (

          <button
            type="button"
            key={world.value}
            className={`wv-nav-item ${
              isHome &&
              selectedWorld === world.value
                ? "active"
                : ""
            }`}
            onClick={() =>
              handleWorld(world.value)
            }
          >

            <Icon
              size={20}
              color={world.color}
            />

            <span>{world.name}</span>

          </button>

        );
      })}

      {/* Personal navigation */}

      <div className="wv-nav-label">

        PERSONAL

      </div>

      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `wv-nav-item ${
            isActive ? "active" : ""
          }`
        }
      >

        <UserCircle size={20} />

        <span>My Profile</span>

      </NavLink>

      <button
        type="button"
        className="wv-nav-item"
        disabled
        title="Life Passport coming in Day 3"
      >

        <BookOpen size={20} />

        <span>Life Passport</span>

      </button>

      {/* Working Saved navigation */}

      <NavLink
        to="/saved"
        className={({ isActive }) =>
          `wv-nav-item ${
            isActive ? "active" : ""
          }`
        }
      >

        <Bookmark size={20} />

        <span>Saved</span>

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