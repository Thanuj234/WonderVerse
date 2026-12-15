
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Clock,
  Sparkles,
  Users,
  MessageCircle,
  UserPlus,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

import useConnectionStats from
  "../../hooks/useConnectionStats";

import { getKnowledgeTopics } from
  "../../api/curiosityApi";

import { getAllAdventures } from
  "../../api/adventureApi";

export default function RightSidebar({ dailyQuest }) {
  const { user } = useAuth();

  const { stats, error } = useConnectionStats();

  const [topics, setTopics] = useState([]);
  const [fallbackQuest, setFallbackQuest] = useState(null);
  const [topicsError, setTopicsError] = useState(false);

  const quest = dailyQuest || fallbackQuest;

  const xp = Math.max(0, Number(user?.xp) || 0);
  const level = Math.floor(xp / 100) + 1;
  const progress = xp % 100;

  useEffect(() => {
    let active = true;

    getKnowledgeTopics()
      .then(data => {
        if (!active || !Array.isArray(data)) return;

        if (!data.length) return;

        const day = Math.floor(Date.now() / 86400000);
        const start = day % data.length;

        const rotated = [
          ...data.slice(start),
          ...data.slice(0, start),
        ];

        setTopics(rotated.slice(0, 4));
      })
      .catch(() => {
        if (active) setTopicsError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (dailyQuest) return;

    let active = true;

    getAllAdventures()
      .then(data => {
        if (
          active &&
          Array.isArray(data) &&
          data.length
        ) {
          const day = Math.floor(Date.now() / 86400000);

          setFallbackQuest(data[day % data.length]);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [dailyQuest]);

  return (
    <aside className="wv-right-sidebar wvr-right-sidebar">

      {/* Today's adventure */}

      <section className="wv-panel wvr-side-panel">

        <div className="wvr-side-heading">

          <span className="wvr-teal">
            TODAY'S ADVENTURE
          </span>

          {quest && (
            <span className="wvr-xp-tag">
              +{quest.xpReward} XP
            </span>
          )}

        </div>

        <h3>
          {quest?.title || "Discover a new adventure"}
        </h3>

        <p className="wvr-side-description">
          {quest?.description ||
            "Explore meaningful real-world activities."}
        </p>

        {quest && (
          <div className="wvr-side-meta">
            <Clock size={14} />
            {quest.durationMinutes} min · Self-reported
          </div>
        )}

        <Link
          to="/adventure"
          className="wvr-outline-teal"
        >
          Explore quests
          <ArrowRight size={15} />
        </Link>

      </section>

      {/* Knowledge discoveries */}

      <section className="wv-panel wvr-side-panel">

        <div className="wvr-side-heading wvr-purple">
          FEATURED DISCOVERIES
        </div>

        <div className="wvr-topic-list">

          {topics.map(topic => (
            <Link
              key={topic.id}
              to={`/curiosity/${topic.slug}`}
            >
              <Sparkles size={15} />
              <span>{topic.title}</span>
            </Link>
          ))}

          {!topics.length && (
            <p>
              {topicsError
                ? "Discoveries are temporarily unavailable."
                : "Explore fascinating knowledge."}
            </p>
          )}

        </div>

        <Link
          to="/curiosity"
          className="wvr-side-link"
        >
          Discover more
          <ArrowRight size={14} />
        </Link>

      </section>

      {/* Community */}

      <section className="wv-panel wvr-side-panel">

        <div className="wvr-side-heading wvr-teal">
          YOUR COMMUNITY
        </div>

        <div className="wvr-community-list">

          <Link to="/connect?tab=FRIENDS">
            <Users size={16} />
            <span>Connections</span>
            <strong>
              {stats?.totalConnections ?? "—"}
            </strong>
          </Link>

          <Link to="/connect?tab=REQUESTS">
            <UserPlus size={16} />
            <span>Friend requests</span>
            <strong>
              {stats?.pendingRequests ?? "—"}
            </strong>
          </Link>

          <Link to="/messages">
            <MessageCircle size={16} />
            <span>Unread messages</span>
            <strong>
              {stats?.unreadMessages ?? "—"}
            </strong>
          </Link>

        </div>

        {error && (
          <p>Community information unavailable.</p>
        )}

        <Link
          to="/connect"
          className="wvr-side-link"
        >
          See all suggestions
          <ArrowRight size={14} />
        </Link>

      </section>

      {/* Passport progress */}

      <section className="wv-panel wvr-side-panel">

        <div className="wvr-side-heading">

          <span className="wvr-gold">
            PASSPORT PROGRESS
          </span>

          <Link to="/passport">Open</Link>

        </div>

        <h3>Level {level} · {xp} XP</h3>

        <div
          className="wvr-progress-track"
          role="progressbar"
          aria-label="Passport progress"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div style={{ width: `${progress}%` }} />
        </div>

        <p>
          {100 - progress} XP to next level
        </p>

      </section>

      <footer className="wv-footer">
        <small>WonderVerse © 2026</small>
      </footer>

    </aside>
  );
}
