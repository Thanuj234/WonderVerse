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

import Create from "./pages/Create";
import PostDetails from "./pages/PostDetails";
import Notifications from "./pages/Notifications";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Saved from "./pages/Saved";
import Settings from "./pages/Settings";

import Adventure from "./pages/Adventure";
import LifePassport from "./pages/LifePassport";

import ExploreWorld from "./pages/ExploreWorld";
import CountryDetails from "./pages/CountryDetails";
import DestinationDetails from "./pages/DestinationDetails";
import FavoritePlaces from "./pages/FavoritePlaces";

import CuriosityWorld from "./pages/CuriosityWorld";
import TopicDetails from "./pages/TopicDetails";
import KnowledgeGalaxy from "./pages/KnowledgeGalaxy";
import CuriosityJournal from "./pages/CuriosityJournal";
import KnowledgeQuiz from "./pages/KnowledgeQuiz";

import JoyWorld from "./pages/JoyWorld";
import ConnectWorld from "./pages/ConnectWorld";
import CreativeWorld from "./pages/CreativeWorld";

import "./styles/integration.css";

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

const protectedPages = [
 {path:"/compose",Component:Create},
 {path:"/posts/:id",Component:PostDetails},
 {path:"/notifications",Component:Notifications},

  { path: "/onboarding", Component: Onboarding },

  { path: "/home", Component: Home },

  { path: "/profile", Component: Profile },

  { path: "/profile/:username", Component: Profile },

  { path: "/saved", Component: Saved },

  { path: "/settings", Component: Settings },

  { path: "/adventure", Component: Adventure },

  { path: "/passport", Component: LifePassport },

  { path: "/explore", Component: ExploreWorld },

  {
    path: "/explore/favorites",
    Component: FavoritePlaces,
  },

  {
    path: "/explore/destinations/:id",
    Component: DestinationDetails,
  },

  {
    path: "/explore/:countryCode",
    Component: CountryDetails,
  },

  { path: "/curiosity", Component: CuriosityWorld },

  {
    path: "/curiosity/galaxy",
    Component: KnowledgeGalaxy,
  },

  {
    path: "/curiosity/journal",
    Component: CuriosityJournal,
  },

  {
    path: "/curiosity/quiz",
    Component: KnowledgeQuiz,
  },

  {
    path: "/curiosity/:slug",
    Component: TopicDetails,
  },

  { path: "/joy", Component: JoyWorld },

  { path: "/connect", Component: ConnectWorld },

  { path: "/creative", Component: CreativeWorld },

];

export default function App() {

  return (

    <MotionConfig reducedMotion="user">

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

        {protectedPages.map(({ path, Component }) => (

          <Route
            key={path}
            path={path}
            element={
              <ProtectedRoute>
                <Component />
              </ProtectedRoute>
            }
          />

        ))}

        <Route
          path="/messages"
          element={
            <ProtectedRoute>
              <Navigate
                to="/connect?tab=MESSAGES"
                replace
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/home" replace />}
        />

      </Routes>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "var(--surface)",
            color: "var(--text)",
            border: "1px solid var(--border)",
            borderRadius: "12px",
          },
        }}
      />

    </MotionConfig>
  );
}