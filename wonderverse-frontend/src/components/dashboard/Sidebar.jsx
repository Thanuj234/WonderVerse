import { Link } from "react-router-dom";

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
  UserCircle,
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
    description: "Discover cultures",
  },
  {
    value: "ADVENTURE",
    name: "Adventure",
    icon: Compass,
    color: "#4ADE80",
    description: "Experience life",
  },
  {
    value: "CURIOSITY",
    name: "Curiosity",
    icon: Brain,
    color: "#A78BFA",
    description: "Learn something new",
  },
  {
    value: "JOY",
    name: "Joy",
    icon: Smile,
    color: "#FBBF24",
    description: "Find your happiness",
  },
  {
    value: "CONNECT",
    name: "Connect",
    icon: Users,
    color: "#2DD4BF",
    description: "Meet new people",
  },
  {
    value: "CREATIVE",
    name: "Creative",
    icon: Palette,
    color: "#F472B6",
    description: "Express yourself",
  },
];

export default function Sidebar({
  selectedWorld,
  onSelectWorld,
}) {

  const { logout } = useAuth();

  return (

    <aside className="wv-sidebar">

      <Link to="/home" className="wv-brand">
        <Orbit size={32} color="#A78BFA" />
        <span>WonderVerse</span>
      </Link>

      <p className="wv-nav-label">UNIVERSE</p>

      <button
        className={`wv-nav-item ${
          !selectedWorld ? "active" : ""
        }`}
        onClick={() => onSelectWorld("")}
      >
        <Home size={20} />
        Home
      </button>

      <p className="wv-nav-label">
        EXPERIENCE WORLDS
      </p>

      {worlds.map((world) => {

        const Icon = world.icon;

        return (

          <button
            key={world.value}
            className={`wv-nav-item ${
              selectedWorld === world.value
                ? "active"
                : ""
            }`}
            onClick={() =>
              onSelectWorld(world.value)
            }
          >
            <Icon
              size={20}
              color={world.color}
            />

            {world.name}
          </button>

        );
      })}

      <p className="wv-nav-label">
        PERSONAL SPACE
      </p>

      <Link
        to="/profile"
        className="wv-nav-item"
      >
        <UserCircle size={20} />
        My Profile
      </Link>

      <button
        className="wv-nav-item"
        disabled
        title="Coming in a future module"
      >
        <Award size={20} />
        Life Passport
      </button>

      <button
        className="wv-nav-item"
        disabled
        title="Coming soon"
      >
        <Bookmark size={20} />
        Saved
      </button>

      <button
        className="wv-nav-item"
        disabled
        title="Coming soon"
      >
        <Settings size={20} />
        Settings
      </button>

      <button
        className="wv-nav-item wv-logout"
        onClick={logout}
      >
        <LogOut size={20} />
        Logout
      </button>

    </aside>
  );
}