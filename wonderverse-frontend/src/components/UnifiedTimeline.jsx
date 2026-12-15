import {
  useEffect,
  useState,
} from "react";

import {
  Globe,
  Compass,
  Brain,
  Smile,
  Palette,
  Clock,
  Zap,
  BookOpen,
} from "lucide-react";

import {
  getWorldProgress,
} from "../api/integrationApi";

const worldConfig = {

  EXPLORE: {
    name: "Explore World",
    icon: Globe,
    color: "#38BDF8",
  },

  ADVENTURE: {
    name: "Adventure World",
    icon: Compass,
    color: "#4ADE80",
  },

  CURIOSITY: {
    name: "Curiosity World",
    icon: Brain,
    color: "#A78BFA",
  },

  JOY: {
    name: "Joy World",
    icon: Smile,
    color: "#FBBF24",
  },

  CREATIVE: {
    name: "Creative World",
    icon: Palette,
    color: "#F472B6",
  },
};

function getList(data, ...keys) {

  if (Array.isArray(data)) {

    return data;
  }

  for (const key of keys) {

    if (Array.isArray(data?.[key])) {

      return data[key];
    }
  }

  return [];
}

function formatDate(value) {

  return new Date(value).toLocaleString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }
  );
}

export default function UnifiedTimeline({

  adventures = [],

}) {

  const [progress, setProgress] = useState(null);

  const [loading, setLoading] = useState(true);

  const [filter, setFilter] = useState("ALL");

  const [limit, setLimit] = useState(10);

  const [error, setError] = useState("");

  useEffect(() => {

    let active = true;

    getWorldProgress()

      .then(data => {

        if (active) setProgress(data);
      })

      .catch(() => {

        if (active) {

          setError(
            "Some experience history is unavailable."
          );
        }
      })

      .finally(() => {

        if (active) setLoading(false);
      });

    return () => {

      active = false;
    };

  }, []);

  const timeline = [

    // ADVENTURE WORLD

    ...adventures.map(item => ({

      id: `adventure-${item.id}`,

      world: "ADVENTURE",

      title: item.title,

      description: item.reflection,

      date: item.completedAt,

      xp: item.xpEarned,

      imageUrl: item.imageUrl,
    })),

    // EXPLORE WORLD

    ...getList(
      progress?.culturalPassport,
      "stamps",
      "countries",
      "content"
    )

      .filter(item => item.collected)

      .map(item => ({

        id: `stamp-${item.countryCode}`,

        world: "EXPLORE",

        title: `${item.countryName} Cultural Stamp`,

        description: "Collected a cultural passport stamp.",

        date: item.collectedAt,

        xp: item.xpReward,
      })),

    // CURIOSITY WORLD

    ...getList(
      progress?.quizHistory,
      "attempts",
      "history",
      "content"
    ).map(item => ({

      id: `quiz-${item.attemptId ?? item.id}`,

      world: "CURIOSITY",

      title: `${item.category} Knowledge Quiz`,

      description:
        `Quiz score: ${item.score} / ${item.totalQuestions}`,

      date: item.attemptedAt,

      xp: item.xpEarned,
    })),

    // JOY WORLD

    ...getList(
      progress?.joyHistory,
      "history",
      "content"
    ).map(item => ({

      id: `joy-${item.id ?? item.activityId}`,

      world: "JOY",

      title: item.title,

      description: "Completed a mood booster activity.",

      date: item.completedAt,

      xp: item.xpEarned,
    })),

    // CREATIVE WORLD

    ...getList(
      progress?.creativeHistory,
      "history",
      "content"
    ).map(item => ({

      id: `creative-${item.id ?? item.promptId}`,

      world: "CREATIVE",

      title:
        item.title ??
        item.promptTitle ??
        "Creative Challenge",

      description:
        item.reflection ??
        "Completed a creative challenge.",

      date: item.completedAt ?? item.createdAt,

      xp: item.xpEarned,
    })),

  ]

    .filter(item =>

      item.date &&
      Number.isFinite(new Date(item.date).getTime())
    )

    .sort((first, second) =>

      new Date(second.date) - new Date(first.date)
    );

  const filteredTimeline = timeline.filter(

    item =>
      filter === "ALL" ||
      item.world === filter
  );

  return (

    <section className="wv-panel passport-section">

      <div className="passport-section-heading">

        <div>

          <h2>

            <BookOpen
              size={23}
              color="#2DD4BF"
            />

            Unified Experience Timeline

          </h2>

          <p>

            Your meaningful moments across WonderVerse.

          </p>

        </div>

      </div>

      <div className="passport-filters">

        <button
          className={filter === "ALL" ? "active" : ""}
          onClick={() => {

            setFilter("ALL");

            setLimit(10);
          }}
        >

          All Worlds

        </button>

        {Object.entries(worldConfig).map(

          ([key, config]) => (

            <button
              key={key}
              className={filter === key ? "active" : ""}
              onClick={() => {

                setFilter(key);

                setLimit(10);
              }}
            >

              {config.name.replace(" World", "")}

            </button>
          )
        )}

      </div>

      {loading && (

        <p className="integration-muted">

          Loading your experience history...

        </p>

      )}

      {error && (

        <p className="integration-muted">

          {error}

        </p>

      )}

      {!loading && filteredTimeline.length === 0 && (

        <div className="passport-empty">

          <Clock size={40} />

          <h3>No experiences yet</h3>

          <p>

            Complete activities to build your timeline.

          </p>

        </div>

      )}

      <div className="passport-timeline">

        {filteredTimeline
          .slice(0, limit)
          .map(item => {

            const config = worldConfig[item.world];

            const Icon = config.icon;

            return (

              <article
                key={item.id}
                className="passport-timeline-item"
              >

                <div
                  className="passport-timeline-dot"
                  style={{
                    color: config.color,
                  }}
                >

                  <Icon size={20} />

                </div>

                <div className="passport-timeline-content">

                  <div className="passport-timeline-top">

                    <span style={{ color: config.color }}>

                      {config.name.toUpperCase()}

                    </span>

                    {Number(item.xp) > 0 && (

                      <strong>

                        <Zap size={14} />

                        +{item.xp} XP

                      </strong>

                    )}

                  </div>

                  <h3>{item.title}</h3>

                  <small>{formatDate(item.date)}</small>

                  <p>{item.description}</p>

                  {item.imageUrl && (

                    <img
                      src={item.imageUrl}
                      alt="Experience memory"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={event => {

                        event.currentTarget.hidden = true;
                      }}
                    />

                  )}

                </div>

              </article>
            );
          })}

      </div>

      {filteredTimeline.length > limit && (

        <button
          className="secondary-button"
          onClick={() =>
            setLimit(value => value + 10)
          }
        >

          Load More Experiences

        </button>

      )}

    </section>
  );
}