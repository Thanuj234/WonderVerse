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

import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Saved from "./pages/Saved";

import Adventure from "./pages/Adventure";
import LifePassport from "./pages/LifePassport";

import ExploreWorld from "./pages/ExploreWorld";
import CountryDetails from "./pages/CountryDetails";

import CuriosityWorld from "./pages/CuriosityWorld";
import TopicDetails from "./pages/TopicDetails";
import KnowledgeGalaxy from "./pages/KnowledgeGalaxy";
import CuriosityJournal from "./pages/CuriosityJournal";
import KnowledgeQuiz from "./pages/KnowledgeQuiz";

import JoyWorld from "./pages/JoyWorld";

import ConnectWorld from "./pages/ConnectWorld";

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

  {
    path: "/onboarding",
    Component: Onboarding,
  },

  {
    path: "/home",
    Component: Home,
  },

  {
    path: "/profile",
    Component: Profile,
  },

  {
    path: "/profile/:username",
    Component: Profile,
  },

  {
    path: "/saved",
    Component: Saved,
  },

  {
    path: "/adventure",
    Component: Adventure,
  },

  {
    path: "/passport",
    Component: LifePassport,
  },

  {
    path: "/explore",
    Component: ExploreWorld,
  },

  {
    path: "/explore/:countryCode",
    Component: CountryDetails,
  },

  {
    path: "/curiosity",
    Component: CuriosityWorld,
  },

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

  {
    path: "/joy",
    Component: JoyWorld,
  },

  {
    path: "/connect",
    Component: ConnectWorld,
  },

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

        {protectedPages.map(
          ({ path, Component }) => (

            <Route
              key={path}
              path={path}
              element={
                <ProtectedRoute>
                  <Component />
                </ProtectedRoute>
              }
            />

          )
        )}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1E2338",
            color: "#F8FAFC",
            border: "1px solid #30354C",
            borderRadius: "12px",
          },
        }}
      />

    </MotionConfig>
  );
}