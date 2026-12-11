import { motion } from "framer-motion";

import {
  Globe,
  Compass,
  Brain,
  Smile,
  Users,
  Palette,
  Sparkles,
} from "lucide-react";

import Logo from "./Logo";

const worlds = [
  {
    name: "Explore",
    icon: Globe,
    color: "#38BDF8",
  },
  {
    name: "Adventure",
    icon: Compass,
    color: "#4ADE80",
  },
  {
    name: "Curiosity",
    icon: Brain,
    color: "#A78BFA",
  },
  {
    name: "Joy",
    icon: Smile,
    color: "#FBBF24",
  },
  {
    name: "Connect",
    icon: Users,
    color: "#2DD4BF",
  },
  {
    name: "Creative",
    icon: Palette,
    color: "#F472B6",
  },
];

export default function AuthLayout({ children }) {
  return (
    <main className="auth-layout">
      <div className="cosmic-glow glow-one" />

      <div className="cosmic-glow glow-two" />

      <motion.section
        className="auth-showcase"
        initial={{ opacity: 0, x: -25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Logo />

        <div className="eyebrow">
          <Sparkles size={16} />
          YOUR UNIVERSE AWAITS
        </div>

        <h1>
          The world is bigger than{" "}
          <span className="gradient-text">
            your feed.
          </span>
        </h1>

        <p className="showcase-description">
          Discover cultures, embrace adventures,
          explore fascinating ideas and build
          meaningful connections.
        </p>

        <div className="world-grid">
          {worlds.map((world, index) => {
            const Icon = world.icon;

            return (
              <motion.div
                key={world.name}
                className="world-tile"
                style={{
                  "--world-color": world.color,
                }}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.08,
                }}
                whileHover={{ y: -5 }}
              >
                <Icon size={28} />

                <span>{world.name}</span>
              </motion.div>
            );
          })}
        </div>

        <p className="showcase-footer">
          Six worlds. One universe.
          Endless possibilities.
        </p>
      </motion.section>

      <motion.section
        className="auth-form-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="auth-card">
          {children}
        </div>
      </motion.section>
    </main>
  );
}