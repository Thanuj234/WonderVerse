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
    description: "Discover countries and cultures.",
  },

  {
    value: "ADVENTURE",
    name: "Adventure",
    icon: Compass,
    color: "#4ADE80",
    description: "Experience real-world adventures.",
  },

  {
    value: "CURIOSITY",
    name: "Curiosity",
    icon: Brain,
    color: "#A78BFA",
    description: "Discover knowledge and new ideas.",
  },

  {
    value: "JOY",
    name: "Joy",
    icon: Smile,
    color: "#FBBF24",
    description: "Find happiness in little things.",
  },

  {
    value: "CONNECT",
    name: "Connect",
    icon: Users,
    color: "#2DD4BF",
    description: "Build meaningful connections.",
  },

  {
    value: "CREATIVE",
    name: "Creative",
    icon: Palette,
    color: "#F472B6",
    description: "Express your imagination.",
  },

];

const worldRoutes = {

  EXPLORE: "/explore",

  ADVENTURE: "/adventure",

  CURIOSITY: "/curiosity",

  JOY: "/joy",

  CONNECT: "/connect",

};

export default function Sidebar({

  selectedWorld = "",

  onSelectWorld,

}) {

  const navigate = useNavigate();

  const location = useLocation();

  const { logout } = useAuth();

  const isHome =
    location.pathname === "/home";

  const handleHome = () => {

    if (isHome && onSelectWorld) {

      onSelectWorld("");

    } else {

      navigate("/home");
    }
  };

  const handleWorld = world => {

    const route = worldRoutes[world];

    if (route) {

      navigate(route);

      return;
    }

    if (isHome && onSelectWorld) {

      onSelectWorld(world);

    } else {

      navigate(`/home?world=${world}`);
    }
  };

  const isWorldActive = world => {

    const route = worldRoutes[world];

    if (route) {

      return (

        location.pathname === route

        ||

        location.pathname.startsWith(
          `${route}/`
        )
      );
    }

    return isHome && selectedWorld === world;
  };

  const navClass = ({ isActive }) =>

    `wv-nav-item ${isActive ? "active" : ""}`;

  const handleLogout = () => {

    logout();

    navigate("/login", { replace: true });
  };

  return (

    <aside className="wv-sidebar">

      <Link
        to="/home"
        className="wv-brand"
      >

        <Orbit size={29} />

        <span>WonderVerse</span>

      </Link>

      <div className="wv-nav-section">

        <span className="wv-nav-label">

          MENU

        </span>

        <button
          className={`wv-nav-item ${
            isHome && !selectedWorld
              ? "active"
              : ""
          }`}
          onClick={handleHome}
        >

          <House size={20} />

          <span>Home</span>

        </button>

      </div>

      <div className="wv-nav-section">

        <span className="wv-nav-label">

          EXPERIENCE WORLDS

        </span>

        {worlds.map(world => {

          const Icon = world.icon;

          return (

            <button
              key={world.value}
              className={`wv-nav-item ${
                isWorldActive(world.value)
                  ? "active"
                  : ""
              }`}
              style={{
                "--world-color": world.color,
              }}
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

      </div>

      <div className="wv-nav-section">

        <span className="wv-nav-label">

          PERSONAL

        </span>

        <NavLink
          to="/profile"
          className={navClass}
        >

          <UserCircle size={20} />

          <span>Profile</span>

        </NavLink>

        <NavLink
          to="/passport"
          className={navClass}
        >

          <BookOpen size={20} />

          <span>Life Passport</span>

        </NavLink>

        <NavLink
          to="/saved"
          className={navClass}
        >

          <Bookmark size={20} />

          <span>Saved</span>

        </NavLink>

        <button
          className="wv-nav-item"
          disabled
        >

          <Settings size={20} />

          <span>Settings</span>

        </button>

      </div>

      <div className="wv-nav-section">

        <button
          className="wv-nav-item"
          onClick={handleLogout}
        >

          <LogOut size={20} />

          <span>Logout</span>

        </button>

      </div>

    </aside>
  );
}