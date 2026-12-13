import { Link } from "react-router-dom";

import {
  BookOpen,
  Compass,
  Zap,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

const explorerTitles = [

  "New Explorer",

  "Rising Explorer",

  "Curious Explorer",

  "World Discoverer",

  "Pathfinder",

  "Experience Seeker",

  "Master Explorer",

  "Universe Voyager",

  "Cosmic Pioneer",

  "WonderVerse Legend",
];

const experienceLoop = [

  "Discover",

  "Learn",

  "Experience",

  "Connect",

  "Share",

  "Preserve",
];

export default function RightSidebar() {

  const { user } = useAuth();

  const xp = Math.max(0, Number(user?.xp) || 0);

  const level = Math.floor(xp / 100) + 1;

  const progress = xp % 100;

  const explorerTitle =
    explorerTitles[Math.min(level - 1, 9)];

  return (

    <aside className="wv-right-sidebar">

      <section className="wv-panel">

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "9px",
            color: "#a78bfa",
          }}
        >

          <BookOpen size={21} />

          <h3>Life Passport</h3>

        </div>

        <h2 style={{ margin: "18px 0 6px" }}>

          Level {level}

        </h2>

        <p
          style={{
            color: "#a78bfa",
            fontSize: "13px",
          }}
        >

          {explorerTitle}

        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "7px",
            margin: "15px 0",
            color: "#fbbf24",
          }}
        >

          <Zap size={18} />

          <strong>{xp} XP</strong>

        </div>

        <div
          style={{
            height: "8px",
            background: "#101323",
            borderRadius: "20px",
            overflow: "hidden",
          }}
        >

          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              background:
                "linear-gradient(90deg, #a78bfa, #2dd4bf)",
              borderRadius: "20px",
            }}
          />

        </div>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "11px",
            margin: "10px 0 18px",
          }}
        >

          {100 - progress} XP to Level {level + 1}

        </p>

        <Link
          to="/passport"
          className="secondary-button"
        >

          View Passport

          <ArrowRight size={15} />

        </Link>

      </section>

      <section className="wv-panel">

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            color: "#4ade80",
          }}
        >

          <Compass size={21} />

          <h3>Daily Adventure</h3>

        </div>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "13px",
            lineHeight: "1.6",
            margin: "15px 0",
          }}
        >

          Turn your everyday moments into
          meaningful experiences.

        </p>

        <Link
          to="/adventure"
          className="secondary-button"
        >

          Explore Adventures

          <ArrowRight size={15} />

        </Link>

      </section>

      <section className="wv-panel">

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >

          <Sparkles
            size={20}
            color="#a78bfa"
          />

          <h3>Experience Loop</h3>

        </div>

        <div className="wv-loop">

          {experienceLoop.map((step, index) => (

            <div key={step}>

              <span>{index + 1}</span>

              <p>{step}</p>

            </div>

          ))}

        </div>

      </section>

      <footer className="wv-footer">

        WonderVerse © 2026

        <p>

          Discover. Experience. Connect.

        </p>

      </footer>

    </aside>
  );
}