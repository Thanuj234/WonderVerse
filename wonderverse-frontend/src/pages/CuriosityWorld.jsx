import WorldCommunity from "../components/dashboard/WorldCommunity";
import { useEffect, useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { motion } from "framer-motion";

import {
  Brain,
  Orbit,
  FlaskConical,
  Cpu,
  Leaf,
  Landmark,
  Sparkles,
  Search,
  Clock,
  ArrowRight,
  LoaderCircle,
  BookOpen,
  Network,
  CircleHelp,
} from "lucide-react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import RightSidebar from "../components/dashboard/RightSidebar";

import {
  getKnowledgeTopics,
  getDailyDiscovery,
} from "../api/curiosityApi";

import "../styles/curiosity.css";

export const topicCategories = {

  SPACE: {
    name: "Space",
    icon: Orbit,
    color: "#A78BFA",
  },

  SCIENCE: {
    name: "Science",
    icon: FlaskConical,
    color: "#38BDF8",
  },

  TECHNOLOGY: {
    name: "Technology",
    icon: Cpu,
    color: "#2DD4BF",
  },

  PSYCHOLOGY: {
    name: "Psychology",
    icon: Brain,
    color: "#F472B6",
  },

  NATURE: {
    name: "Nature",
    icon: Leaf,
    color: "#4ADE80",
  },

  HISTORY: {
    name: "History",
    icon: Landmark,
    color: "#FBBF24",
  },
};

export function KnowledgeCard({ topic }) {

  const category = topicCategories[topic.category];

  const Icon = category?.icon || Brain;

  return (

    <motion.article
      className="curiosity-topic-card"
      style={{
        "--topic-color": category?.color || "#A78BFA",
      }}
      whileHover={{ y: -4 }}
    >

      <Link to={`/curiosity/${topic.slug}`}>

        <div className="curiosity-topic-art">

          <div className="curiosity-art-orbit" />

          <Icon size={64} strokeWidth={1.2} />

          <Sparkles
            size={18}
            className="curiosity-art-sparkle"
          />

        </div>

        <div className="curiosity-topic-content">

          <span className="curiosity-category-label">

            {category?.name || topic.category}

          </span>

          <h3>{topic.title}</h3>

          <p>{topic.summary}</p>

          <div className="curiosity-card-footer">

            <span>

              <Clock size={14} />

              {topic.readingMinutes} min read

            </span>

            <ArrowRight size={18} />

          </div>

        </div>

      </Link>

    </motion.article>
  );
}

export default function CuriosityWorld() {

  const navigate = useNavigate();

  const [topics, setTopics] = useState([]);

  const [daily, setDaily] = useState(null);

  const [category, setCategory] = useState("");

  const [keyword, setKeyword] = useState("");

  const [loading, setLoading] = useState(true);

  const [dailyLoading, setDailyLoading] = useState(true);

  const [error, setError] = useState("");

  const [dailyError, setDailyError] = useState("");

  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {

    let active = true;

    setDailyLoading(true);
    setDailyError("");

    getDailyDiscovery()

      .then(data => {

        if (active) {
          setDaily(data);
        }
      })

      .catch(() => {

        if (active) {

          setDailyError(
            "Daily discovery is currently unavailable."
          );
        }
      })

      .finally(() => {

        if (active) {
          setDailyLoading(false);
        }
      });

    return () => {
      active = false;
    };

  }, [reloadKey]);

  useEffect(() => {

    let active = true;

    setLoading(true);
    setError("");

    const timer = setTimeout(() => {

      getKnowledgeTopics(category, keyword)

        .then(data => {

          if (active) {
            setTopics(data);
          }
        })

        .catch(error => {

          if (active) {

            setError(
              error.response?.data?.message ||
              "Unable to load knowledge topics."
            );
          }
        })

        .finally(() => {

          if (active) {
            setLoading(false);
          }
        });

    }, 300);

    return () => {

      active = false;

      clearTimeout(timer);
    };

  }, [category, keyword, reloadKey]);

  const dailyCategory = topicCategories[daily?.category];

  const DailyIcon = dailyCategory?.icon || Brain;

  return (

    <div className="wv-dashboard">

      <Sidebar
        selectedWorld="CURIOSITY"
        onSelectWorld={world =>
          navigate(
            world
              ? `/home?world=${world}`
              : "/home"
          )
        }
      />

      <div className="wv-main-layout">

        <Topbar />

        <div className="wv-dashboard-content">

          <main className="wv-feed curiosity-page">

            <motion.section
              className="curiosity-hero"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >

              <div className="curiosity-hero-text">

                <span className="curiosity-eyebrow">

                  THE WORLD OF KNOWLEDGE

                </span>

                <h1>Curiosity World</h1>

                <p>

                  Every great discovery begins with a question.
                  Explore the unknown, connect ideas
                  and discover something extraordinary.

                </p>

                <button
                  className="curiosity-primary-button"
                  onClick={() =>
                    document
                      .getElementById("knowledge-topics")
                      ?.scrollIntoView({
                        behavior: "smooth",
                      })
                  }
                >

                  <Sparkles size={17} />

                  Start Discovering

                </button>

              </div>

              <div className="curiosity-hero-art">

                <div className="curiosity-hero-ring" />

                <Brain size={105} strokeWidth={1.1} />

                <Sparkles
                  className="curiosity-hero-sparkle"
                  size={28}
                />

              </div>

            </motion.section>

            {/* Daily Discovery */}

            <section className="wv-panel curiosity-daily">

              <div className="curiosity-daily-label">

                <Sparkles size={18} />

                DAILY DISCOVERY

              </div>

              {dailyLoading ? (

                <div className="curiosity-state">

                  <LoaderCircle className="spin" />

                  Loading discovery...

                </div>

              ) : dailyError ? (

                <div className="curiosity-state">

                  <p>{dailyError}</p>

                  <button
                    className="curiosity-primary-button"
                    onClick={() =>
                      setReloadKey(value => value + 1)
                    }
                  >

                    Retry

                  </button>

                </div>

              ) : daily && (

                <div className="curiosity-daily-body">

                  <div
                    className="curiosity-daily-art"
                    style={{
                      color: dailyCategory?.color || "#A78BFA",
                    }}
                  >

                    <DailyIcon
                      size={80}
                      strokeWidth={1.1}
                    />

                  </div>

                  <div className="curiosity-daily-text">

                    <span className="curiosity-eyebrow">

                      {dailyCategory?.name}

                    </span>

                    <h2>{daily.title}</h2>

                    <p>{daily.summary}</p>

                    <div className="curiosity-reading-time">

                      <Clock size={15} />

                      {daily.readingMinutes} min read

                    </div>

                    <Link
                      className="curiosity-primary-button"
                      to={`/curiosity/${daily.slug}`}
                    >

                      Start Discovery

                      <ArrowRight size={17} />

                    </Link>

                  </div>

                </div>

              )}

            </section>

            {/* Categories */}

            <section>

              <div className="curiosity-section-heading">

                <h2>Explore Categories</h2>

                <p>What are you curious about today?</p>

              </div>

              <div className="curiosity-category-grid">

                {Object.entries(topicCategories)
                  .map(([value, item]) => {

                    const Icon = item.icon;

                    return (

                      <button
                        key={value}
                        type="button"
                        className={`curiosity-category-card ${
                          category === value ? "active" : ""
                        }`}
                        style={{
                          "--topic-color": item.color,
                        }}
                        onClick={() =>
                          setCategory(previous =>
                            previous === value ? "" : value
                          )
                        }
                        aria-pressed={category === value}
                      >

                        <Icon size={28} />

                        <strong>{item.name}</strong>

                      </button>
                    );
                  })}

              </div>

            </section>

            {/* Curiosity Features */}

            <section className="curiosity-feature-grid">

              <Link
                to="/curiosity/galaxy"
                className="curiosity-feature-card"
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  borderColor: "#A78BFA70",
                  background:
                    "linear-gradient(135deg, #7c3aed25, #171b30)",
                }}
              >

                <Network size={26} />

                <strong>Knowledge Galaxy</strong>

                <p>Connect ideas and explore knowledge.</p>

                <small style={{ color: "#A78BFA" }}>

                  Explore Galaxy

                  <ArrowRight size={14} />

                </small>

              </Link>

              <Link
                to="/curiosity/journal"
                className="curiosity-feature-card"
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  borderColor: "#F472B670",
                  background:
                    "linear-gradient(135deg, #f472b615, #171b30)",
                }}
              >

                <BookOpen size={26} color="#F472B6" />

                <strong>Curiosity Journal</strong>

                <p>Save discoveries and personal reflections.</p>

                <small style={{ color: "#F472B6" }}>

                  Open Journal

                  <ArrowRight size={14} />

                </small>

              </Link>

              <Link
                to="/curiosity/quiz"
                className="curiosity-feature-card"
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  borderColor: "#FBBF2470",
                  background: "linear-gradient(135deg, #fbbf2415, #171b30)",
                }}
              >
                <CircleHelp size={26} color="#FBBF24" />
                <strong>Knowledge Quiz</strong>
                <p>Test your knowledge and earn XP.</p>
                <small style={{ color: "#FBBF24" }}>
                  Start Challenge <ArrowRight size={14} />
                </small>
              </Link>

            </section>

            {/* Knowledge topics */}

            <section id="knowledge-topics">

              <div className="curiosity-section-heading">

                <h2>Discover Something New</h2>

                <p>Follow your curiosity.</p>

              </div>

              <div className="curiosity-search">

                <Search size={19} />

                <input
                  type="search"
                  aria-label="Search knowledge topics"
                  placeholder="Search topics, ideas and discoveries..."
                  value={keyword}
                  onChange={event =>
                    setKeyword(event.target.value)
                  }
                />

              </div>

              <div className="curiosity-results-heading">

                <span>

                  {category
                    ? topicCategories[category]?.name
                    : "All Topics"}

                  {!loading && !error &&
                    ` · ${topics.length} results`}

                </span>

                {(category || keyword) && (

                  <button
                    onClick={() => {

                      setCategory("");

                      setKeyword("");
                    }}
                  >

                    Clear Filters

                  </button>

                )}

              </div>

              {loading ? (

                <div className="wv-panel curiosity-state">

                  <LoaderCircle
                    className="spin"
                    size={30}
                  />

                  Discovering topics...

                </div>

              ) : error ? (

                <div className="wv-panel curiosity-state">

                  <p>{error}</p>

                  <button
                    className="curiosity-primary-button"
                    onClick={() =>
                      setReloadKey(value => value + 1)
                    }
                  >

                    Try Again

                  </button>

                </div>

              ) : topics.length === 0 ? (

                <div className="wv-panel curiosity-state">

                  <Search size={32} />

                  <h3>No topics found</h3>

                  <p>Try another keyword or category.</p>

                </div>

              ) : (

                <div className="curiosity-topic-grid">

                  {topics.map(topic => (

                    <KnowledgeCard
                      key={topic.id}
                      topic={topic}
                    />

                  ))}

                </div>

              )}

            </section>

          <WorldCommunity world="CURIOSITY" />
          </main>

          <RightSidebar />

        </div>

      </div>

    </div>
  );
}