import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  Settings as SettingsIcon,
  User,
  Mail,
  Sun,
  Moon,
  LogOut,
  Bookmark,
  BookOpen,
  ChevronRight,
  Shield,
  Palette,
} from "lucide-react";

import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import RightSidebar from "../components/dashboard/RightSidebar";
import Avatar from "../components/Avatar";

import {
  getTheme,
  applyTheme,
} from "../utils/theme";

import "../styles/settings.css";

export default function Settings() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [theme, setTheme] = useState(getTheme);

  const changeTheme = selectedTheme => {

    setTheme(applyTheme(selectedTheme));

    toast.success(
      `${selectedTheme === "dark" ? "Dark" : "Light"} mode enabled`
    );
  };

  const handleLogout = () => {

    logout();

    navigate("/login", { replace: true });
  };

  return (

    <div className="wv-dashboard">

      <Sidebar />

      <div className="wv-main-layout">

        <Topbar />

        <div className="wv-dashboard-content">

          <main className="wv-feed settings-page">

            {/* HERO */}

            <section className="settings-hero">

              <div>

                <small>YOUR PERSONAL SPACE</small>

                <h1>Settings</h1>

                <p>
                  Manage your account and personalize
                  your WonderVerse experience.
                </p>

              </div>

              <SettingsIcon
                size={75}
                strokeWidth={1.3}
              />

            </section>

            {/* ACCOUNT */}

            <section className="wv-panel settings-panel">

              <h2>
                <User size={22} />
                My Account
              </h2>

              <div className="settings-account">

                <Avatar
                  name={user?.fullName}
                  image={user?.profileImageUrl}
                  size={65}
                />

                <div>

                  <h3>{user?.fullName}</h3>

                  <p>@{user?.username}</p>

                </div>

              </div>

              <div className="settings-info">

                <Mail size={19} />

                <div>

                  <small>Email address</small>

                  <strong>{user?.email}</strong>

                </div>

              </div>

              <Link
                to="/profile"
                className="settings-link"
              >

                <User size={20} />

                <div>

                  <strong>Edit Profile</strong>

                  <small>
                    Manage your personal information
                  </small>

                </div>

                <ChevronRight size={19} />

              </Link>

            </section>

            {/* APPEARANCE */}

            <section className="wv-panel settings-panel">

              <h2>

                <Palette size={22} />

                Appearance

              </h2>

              <p className="settings-description">

                Choose how WonderVerse looks on your device.

              </p>

              <div className="settings-theme-grid">

                <button
                  className={`settings-theme ${
                    theme === "dark" ? "selected" : ""
                  }`}
                  onClick={() => changeTheme("dark")}
                  aria-pressed={theme === "dark"}
                >

                  <Moon size={30} />

                  <strong>Dark Mode</strong>

                  <small>Cosmic experience</small>

                </button>

                <button
                  className={`settings-theme ${
                    theme === "light" ? "selected" : ""
                  }`}
                  onClick={() => changeTheme("light")}
                  aria-pressed={theme === "light"}
                >

                  <Sun size={30} />

                  <strong>Light Mode</strong>

                  <small>Bright experience</small>

                </button>

              </div>

            </section>

            {/* PERSONAL COLLECTION */}

            <section className="wv-panel settings-panel">

              <h2>

                <BookOpen size={22} />

                Your Collection

              </h2>

              <Link
                to="/saved"
                className="settings-link"
              >

                <Bookmark size={21} />

                <div>

                  <strong>Saved Experiences</strong>

                  <small>
                    View your bookmarked posts
                  </small>

                </div>

                <ChevronRight size={19} />

              </Link>

              <Link
                to="/passport"
                className="settings-link"
              >

                <BookOpen size={21} />

                <div>

                  <strong>Life Passport</strong>

                  <small>
                    View achievements and progress
                  </small>

                </div>

                <ChevronRight size={19} />

              </Link>

            </section>

            {/* SECURITY */}

            <section className="wv-panel settings-panel">

              <h2>

                <Shield size={22} />

                Account & Security

              </h2>

              <p className="settings-description">

                Sign out of your current WonderVerse session.

              </p>

              <button
                className="settings-logout"
                onClick={handleLogout}
              >

                <LogOut size={19} />

                Logout

              </button>

            </section>

            <footer className="settings-footer">

              <strong>WonderVerse v1.0</strong>

              <p>Discover. Experience. Connect.</p>

              <small>© 2026 WonderVerse</small>

            </footer>

          </main>

          <RightSidebar />

        </div>

      </div>

    </div>
  );
}