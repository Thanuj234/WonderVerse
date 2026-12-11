import { Link } from "react-router-dom";

import { motion } from "framer-motion";

import {
  Globe,
  Compass,
  Brain,
  Smile,
  Users,
  Palette,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import Logo from "../components/Logo";

import { useAuth } from "../context/AuthContext";

const worlds = [
  {
    name: "Explore World",
    description: "Discover cultures and global lifestyles.",
    icon: Globe,
    color: "#38BDF8",
  },
  {
    name: "Adventure World",
    description: "Turn everyday life into exciting quests.",
    icon: Compass,
    color: "#4ADE80",
  },
  {
    name: "Curiosity World",
    description: "Follow your curiosity and discover ideas.",
    icon: Brain,
    color: "#A78BFA",
  },
  {
    name: "Joy World",
    description: "Enjoy puzzles, games and fun challenges.",
    icon: Smile,
    color: "#FBBF24",
  },
  {
    name: "Connect World",
    description: "Meet people who share your interests.",
    icon: Users,
    color: "#2DD4BF",
  },
  {
    name: "Creative World",
    description: "Express yourself and inspire others.",
    icon: Palette,
    color: "#F472B6",
  },
];

export default function Landing() {
  const { user } = useAuth();

  const destination = user
    ? user.onboardingCompleted
      ? "/home"
      : "/onboarding"
    : "/register";

  return (
    <main className="landing-page">
      <div className="cosmic-glow glow-one" />

      <div className="cosmic-glow glow-two" />

      <nav className="landing-nav">
        <Logo />

        <div className="nav-actions">
          {!user && (
            <Link
              to="/login"
              className="secondary-button"
            >
              Sign in
            </Link>
          )}

          <Link
            to={destination}
            className="primary-button"
          >
            {user ? "Continue journey" : "Get started"}
          </Link>
        </div>
      </nav>

      <motion.section
        className="landing-hero"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="eyebrow">
          <Sparkles size={18} />
          DISCOVER. EXPERIENCE. CONNECT.
        </div>

        <h1>
          The world is bigger than{" "}
          <span className="gradient-text">
            your feed.
          </span>
        </h1>

        <p>
          Explore new cultures, complete real-life
          adventures, discover fascinating ideas
          and connect with people around the world.
        </p>

        <Link
          to={destination}
          className="primary-button hero-button"
        >
          Begin your journey
          <ArrowRight size={20} />
        </Link>
      </motion.section>

      <section className="world-section">
        <h2>Six worlds. One universe.</h2>

        <p>Discover your next extraordinary experience.</p>

        <div className="landing-world-grid">
          {worlds.map((world, index) => {
            const Icon = world.icon;

            return (
              <motion.article
                key={world.name}
                className="landing-world-card"
                style={{
                  "--world-color": world.color,
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.1,
                }}
                whileHover={{ y: -6 }}
              >
                <Icon size={36} />

                <h3>{world.name}</h3>

                <p>{world.description}</p>

                <Link
                  to={destination}
                  className="world-link"
                >
                  Begin exploring
                  <ArrowRight size={16} />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </section>

      <footer className="landing-footer">
        Don't just scroll through life.
        Experience it.
      </footer>
    </main>
  );
}