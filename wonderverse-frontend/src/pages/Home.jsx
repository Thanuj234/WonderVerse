
import { useEffect, useState, useRef } from "react";

import {
  Sparkles,
  Clock,
  ArrowRight,
  Zap,
  Globe,
} from "lucide-react";

import {
  Link,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import { getFeed } from "../api/postApi";
import { getCountries } from "../api/exploreApi";
import { getAllAdventures } from "../api/adventureApi";

import Sidebar, {
  worlds,
} from "../components/dashboard/Sidebar";

import Topbar from "../components/dashboard/Topbar";
import RightSidebar from "../components/dashboard/RightSidebar";
import PostComposer from "../components/dashboard/PostComposer";
import PostCard from "../components/dashboard/PostCard";

import "../styles/integration.css";
import "../styles/dashboardRedesign.css";

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [searchParams, setSearchParams] =
    useSearchParams();

  const requestedWorld = searchParams.get("world") || "";

  const selectedWorld = worlds.some(
    world => world.value === requestedWorld
  ) ? requestedWorld : "";

  const setSelectedWorld = value => {
    setSearchParams(value ? { world: value } : {});
  };

  const [posts, setPosts] = useState([]);
  const [countries, setCountries] = useState([]);
  const [dailyQuest, setDailyQuest] = useState(null);
  const [discoveryError, setDiscoveryError] = useState(false);

  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const requestId = useRef(0);

  const firstName =
    user?.fullName?.split(" ")[0] || "Explorer";

  const xp = Math.max(0, Number(user?.xp) || 0);
  const level = Math.floor(xp / 100) + 1;

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good morning"
      : hour < 17
        ? "Good afternoon"
        : "Good evening";

  // Load actual countries and adventures.

  useEffect(() => {
    let active = true;

    async function loadDiscoveries() {
      const [countryResult, questResult] =
        await Promise.allSettled([
          getCountries(),
          getAllAdventures(),
        ]);

      if (!active) return;

      if (countryResult.status === "fulfilled") {
        const data = countryResult.value;

        setCountries(
          Array.isArray(data)
            ? data.slice(0, 5)
            : []
        );
      }

      if (questResult.status === "fulfilled") {
        const quests = questResult.value;

        if (Array.isArray(quests) && quests.length) {
          const day = Math.floor(
            Date.now() / 86400000
          );

          setDailyQuest(
            quests[day % quests.length]
          );
        }
      }

      setDiscoveryError(
        countryResult.status === "rejected" ||
        questResult.status === "rejected"
      );
    }

    loadDiscoveries();

    return () => {
      active = false;
    };
  }, []);

  // Load the experience feed.

  useEffect(() => {
    const currentRequest = ++requestId.current;

    async function loadFeed() {
      setLoading(true);
      setError("");
      setPosts([]);
      setPage(0);
      setHasMore(false);

      try {
        const data = await getFeed(
          selectedWorld,
          0,
          10
        );

        if (currentRequest !== requestId.current) {
          return;
        }

        setPosts(data.content || []);
        setHasMore(!data.last);

      } catch {
        if (currentRequest === requestId.current) {
          setError("Unable to load experiences.");
        }

      } finally {
        if (currentRequest === requestId.current) {
          setLoading(false);
        }
      }
    }

    loadFeed();

    return () => {
      requestId.current++;
    };

  }, [selectedWorld, reloadKey]);

  const refreshFeed = () => {
    setReloadKey(value => value + 1);
  };

  const loadMore = async () => {
    if (loading || !hasMore) return;

    const currentRequest = requestId.current;

    setLoading(true);
    setError("");

    try {
      const nextPage = page + 1;

      const data = await getFeed(
        selectedWorld,
        nextPage,
        10
      );

      if (currentRequest !== requestId.current) {
        return;
      }

      setPosts(previous => {
        const ids = new Set(
          previous.map(post => post.id)
        );

        return [
          ...previous,
          ...(data.content || []).filter(
            post => !ids.has(post.id)
          ),
        ];
      });

      setPage(nextPage);
      setHasMore(!data.last);

    } catch {
      if (currentRequest === requestId.current) {
        setError("Unable to load more posts.");
      }

    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false);
      }
    }
  };

  return (
    <div className="wv-dashboard">

      <Sidebar />

      <div className="wv-main-layout">

        <Topbar />

        <div className="wv-dashboard-content">

          <main className="wv-feed wvr-home">

            {/* Personalized greeting */}

            <section className="wvr-greeting">

              <div>
                <small>{greeting}</small>

                <h1>
                  {firstName}, what are you curious
                  about today?
                </h1>
              </div>

              <Link
                to="/passport"
                className="wvr-level-pill"
              >
                Level {level} · {xp} XP
              </Link>

            </section>

            {/* Six experience worlds */}

            <section className="wvr-world-grid">

              {worlds.map(world => {
                const Icon = world.icon;

                return (
                  <Link
                    key={world.value}
                    to={world.route}
                    className="wvr-world-tile"
                    style={{
                      "--world-color": world.color,
                    }}
                  >
                    <span className="wvr-world-icon">
                      <Icon size={22} />
                    </span>

                    <strong>
                      {world.name.replace(" World", "")}
                    </strong>
                  </Link>
                );
              })}

            </section>

            {/* Daily featured adventure */}

            <section className="wvr-recommendation">

              <div className="wvr-kicker">
                <Sparkles size={17} />
                TODAY'S RECOMMENDED EXPERIENCE
              </div>

              <h2>
                {dailyQuest?.title ||
                  "Make today an adventure"}
              </h2>

              <p>
                {dailyQuest?.description ||
                  "Discover meaningful experiences and turn everyday moments into memories."}
              </p>

              {dailyQuest && (
                <div className="wvr-quest-meta">

                  <span>
                    <Clock size={14} />
                    {dailyQuest.durationMinutes} min
                  </span>

                  <span>
                    {dailyQuest.category}
                  </span>

                  <strong>
                    <Zap size={14} />
                    +{dailyQuest.xpReward} XP
                  </strong>

                  <span>Self-reported completion</span>

                </div>
              )}

              <Link
                to="/adventure"
                className="wvr-teal-button"
              >
                Explore quests
                <ArrowRight size={16} />
              </Link>

            </section>

            {/* Cultural destinations */}

            <section className="wvr-cultural-section">

              <div className="wv-section-heading">
                <h2>Cultural discoveries</h2>

                <Link to="/explore">
                  Explore all
                </Link>
              </div>

              <div className="wvr-country-grid">

                {countries.map(country => (
                  <Link
                    key={country.countryCode}
                    to={`/explore/${country.countryCode}`}
                    className="wvr-country-card"
                  >

                    <Globe
                      className="wvr-country-fallback"
                      size={30}
                    />

                    {country.imageUrl && (
                      <img
                        src={country.imageUrl}
                        alt={country.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={event => {
                          event.currentTarget.hidden = true;
                        }}
                      />
                    )}

                    <div className="wvr-country-caption">

                      <strong>{country.name}</strong>

                      <small>
                        {country.tagline || country.capital}
                      </small>

                    </div>

                  </Link>
                ))}

              </div>

              {discoveryError && (
                <small className="wvr-muted">
                  Some discoveries are temporarily unavailable.
                </small>
              )}

            </section>

            {/* Create experience */}

            <section
              id="create-experience"
              className="wvr-composer-anchor"
            >
              <PostComposer
                selectedWorld={selectedWorld}
                onPostCreated={post => {
                  if (
                    selectedWorld &&
                    post?.world !== selectedWorld
                  ) {
                    navigate("/home");
                  }

                  refreshFeed();
                }}
              />
            </section>

            {/* Feed filters */}

            <div className="wv-section-heading">

              <h2>Experience feed</h2>

              <button
                className="wv-secondary-button"
                onClick={refreshFeed}
              >
                Refresh
              </button>

            </div>

            <div className="wv-feed-filters">

              <button
                className={!selectedWorld ? "active" : ""}
                onClick={() => setSelectedWorld("")}
              >
                All Worlds
              </button>

              {worlds.map(world => (
                <button
                  key={world.value}
                  className={
                    selectedWorld === world.value
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setSelectedWorld(world.value)
                  }
                >
                  {world.name.replace(" World", "")}
                </button>
              ))}

            </div>

            {error && (
              <div className="wv-panel">
                <p>{error}</p>

                <button
                  className="wv-secondary-button"
                  onClick={refreshFeed}
                >
                  Try again
                </button>
              </div>
            )}

            {!loading && !error && !posts.length && (
              <div className="wv-panel wv-empty">

                <Sparkles
                  size={38}
                  color="#A78BFA"
                />

                <h3>Your universe is waiting</h3>

                <p>
                  Be the first to share an experience
                  in this world.
                </p>

              </div>
            )}

            {posts.map(post => (
              <PostCard
                key={post.id}
                post={post}
                onUpdated={refreshFeed}
                onDeleted={refreshFeed}
              />
            ))}

            {loading && (
              <div className="wv-loading">
                <div className="wv-spinner" />
                Loading experiences...
              </div>
            )}

            {hasMore && !loading && (
              <button
                className="wv-secondary-button wv-load-more"
                onClick={loadMore}
              >
                Load more experiences
              </button>
            )}

          </main>

          <RightSidebar dailyQuest={dailyQuest} />

        </div>

      </div>

    </div>
  );
}
