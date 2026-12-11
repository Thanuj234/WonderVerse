import {
  Award,
  Compass,
  Sparkles,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

export default function RightSidebar() {

  const { user } = useAuth();

  return (

    <aside className="wv-right-sidebar">

      <section className="wv-panel">

        <Award
          size={35}
          color="#FBBF24"
        />

        <h3>Life Passport</h3>

        <p>Level 1 · New Explorer</p>

        <h2>{user?.xp ?? 0} XP</h2>

        <small>
          Your achievements will appear here.
        </small>

      </section>

      <section className="wv-panel">

        <Compass
          size={30}
          color="#4ADE80"
        />

        <h3>Daily Adventure</h3>

        <p>
          Your personalized adventures are
          coming soon.
        </p>

        <button
          className="wv-secondary-button"
          disabled
        >
          Coming soon
        </button>

      </section>

      <section className="wv-panel">

        <Sparkles
          size={30}
          color="#A78BFA"
        />

        <h3>Experience Loop</h3>

        <div className="wv-loop">

          {[
            "Discover",
            "Learn",
            "Experience",
            "Connect",
            "Share",
            "Preserve",
          ].map((step, index) => (

            <div key={step}>

              <span>{index + 1}</span>

              {step}

            </div>

          ))}

        </div>

      </section>

      <small className="wv-footer">
        WonderVerse © 2026
        <br />
        The world is bigger than your feed.
      </small>

    </aside>
  );
}