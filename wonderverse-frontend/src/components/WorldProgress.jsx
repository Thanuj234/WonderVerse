import {
  useEffect,
  useState,
} from "react";

import { Link } from "react-router-dom";

import {
  Globe,
  Brain,
  Smile,
  Palette,
  Users,
  Compass,
  ArrowRight,
  BookOpen,
  Bookmark,
  RefreshCw,
  Sparkles,
} from "lucide-react";

import {
  getWorldProgress,
} from "../api/integrationApi";

import useConnectionStats from
  "../hooks/useConnectionStats";

import "../styles/integration.css";

function getList(data, ...keys) {

  if (Array.isArray(data)) {

    return data;
  }

  for (const key of keys) {

    if (Array.isArray(data?.[key])) {

      return data[key];
    }
  }

  return null;
}

function getCount(data, ...keys) {

  const list = getList(data, ...keys);

  return list === null ? null : list.length;
}

export default function WorldProgress({

  completedAdventures = 0,

}) {

  const [progress, setProgress] = useState(null);

  const [loading, setLoading] = useState(true);

  const [reloadKey, setReloadKey] = useState(0);

  const [error, setError] = useState("");

  const { stats } = useConnectionStats();

  useEffect(() => {

    let active = true;

    const loadProgress = async () => {

      setLoading(true);

      setError("");

      try {

        const data = await getWorldProgress();

        if (active) {

          setProgress(data);
        }

      } catch {

        if (active) {

          setError("Unable to load world progress.");
        }

      } finally {

        if (active) {

          setLoading(false);
        }
      }
    };

    loadProgress();

    return () => {

      active = false;
    };

  }, [reloadKey]);

  const stamps = getList(

    progress?.culturalPassport,

    "stamps",

    "countries",

    "content"
  );

  const collectedStamps = stamps === null

    ? null

    : stamps.filter(item => item.collected).length;

  const quizAttempts = getCount(

    progress?.quizHistory,

    "attempts",

    "history",

    "content"
  );

  const joyActivities = getCount(

    progress?.joyHistory,

    "history",

    "content"
  );

  const creativeChallenges = getCount(

    progress?.creativeHistory,

    "history",

    "content"
  );

  const creations = getCount(

    progress?.creations,

    "creations",

    "content"
  );

  const curiosityJournalCount = getCount(

    progress?.curiosityJournal,

    "entries",

    "content"
  );

  const creativeJournalCount = getCount(

    progress?.creativeJournal,

    "entries",

    "content"
  );

  const savedData = progress?.savedCount;

  const savedCount = typeof savedData === "number"

    ? savedData

    : savedData?.totalSaved ??
      savedData?.count ??
      null;

  const items = [

    {
      name: "Explore World",
      label: "Cultural stamps collected",
      value: collectedStamps,
      color: "#38BDF8",
      icon: Globe,
      route: "/explore",
    },

    {
      name: "Adventure World",
      label: "Adventures completed",
      value: completedAdventures,
      color: "#4ADE80",
      icon: Compass,
      route: "/adventure",
    },

    {
      name: "Curiosity World",
      label: "Knowledge quiz attempts",
      value: quizAttempts,
      color: "#A78BFA",
      icon: Brain,
      route: "/curiosity",
    },

    {
      name: "Joy World",
      label: "Mood activities completed",
      value: joyActivities,
      color: "#FBBF24",
      icon: Smile,
      route: "/joy",
    },

    {
      name: "Connect World",
      label: "Accepted connections",
      value: stats?.totalConnections,
      color: "#2DD4BF",
      icon: Users,
      route: "/connect",
    },

    {
      name: "Creative World",
      label: "Creative challenges completed",
      value: creativeChallenges,
      color: "#F472B6",
      icon: Palette,
      route: "/creative",
    },
  ];

  const personalItems = [

    {
      label: "My Creations",
      value: creations,
      icon: Palette,
      color: "#F472B6",
      route: "/creative",
    },

    {
      label: "Curiosity Journal",
      value: curiosityJournalCount,
      icon: BookOpen,
      color: "#A78BFA",
      route: "/curiosity/journal",
    },

    {
      label: "Creative Journal",
      value: creativeJournalCount,
      icon: BookOpen,
      color: "#F472B6",
      route: "/creative",
    },

    {
      label: "Saved Experiences",
      value: savedCount,
      icon: Bookmark,
      color: "#38BDF8",
      route: "/saved",
    },
  ];

  return (

    <section className="wv-panel passport-section">

      <div className="passport-section-heading">

        <div>

          <h2>

            <Sparkles
              size={22}
              color="#A78BFA"
            />

            Your World Progress

          </h2>

          <p>

            One universe. Six different journeys.

          </p>

        </div>

        <button
          className="passport-refresh"
          disabled={loading}
          onClick={() =>
            setReloadKey(value => value + 1)
          }
          aria-label="Refresh world progress"
        >

          <RefreshCw
            size={18}
            className={loading ? "spin" : ""}
          />

        </button>

      </div>

      {error && (

        <p className="integration-muted">

          {error}

        </p>

      )}

      <div className="integration-world-progress">

        {items.map(item => {

          const Icon = item.icon;

          return (

            <Link
              key={item.name}
              to={item.route}
              className="integration-world-progress-card"
              style={{
                "--progress-color": item.color,
              }}
            >

              <Icon size={27} />

              <h3>{item.name}</h3>

              <strong>

                {loading ? "..." : item.value ?? "—"}

              </strong>

              <small>{item.label}</small>

              <ArrowRight size={16} />

            </Link>
          );
        })}

      </div>

      <div className="integration-personal-heading">

        <h2>Personal Collection</h2>

        <p>

          Everything you have created and preserved.

        </p>

      </div>

      <div className="integration-personal-grid">

        {personalItems.map(item => {

          const Icon = item.icon;

          return (

            <Link
              key={item.label}
              to={item.route}
              className="integration-personal-card"
            >

              <Icon
                size={22}
                color={item.color}
              />

              <div>

                <strong>

                  {loading ? "..." : item.value ?? "—"}

                </strong>

                <small>{item.label}</small>

              </div>

              <ArrowRight size={15} />

            </Link>
          );
        })}

      </div>

      {progress?.dailyJoy?.completed && (

        <div className="integration-daily-completed">

          <Smile size={22} />

          Today's Joy Challenge completed!

        </div>

      )}

    </section>
  );
}