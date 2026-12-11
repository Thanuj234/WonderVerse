import {
  useEffect,
  useState,
  useRef,
} from "react";

import {
  Sparkles,
  Orbit,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import { getFeed } from "../api/postApi";

import Sidebar, {
  worlds,
} from "../components/dashboard/Sidebar";

import Topbar from "../components/dashboard/Topbar";

import RightSidebar from
  "../components/dashboard/RightSidebar";

import PostComposer from
  "../components/dashboard/PostComposer";

import PostCard from
  "../components/dashboard/PostCard";

export default function Home() {

  const { user } = useAuth();

  const [selectedWorld, setSelectedWorld] =
    useState("");

  const [posts, setPosts] = useState([]);

  const [page, setPage] = useState(0);

  const [hasMore, setHasMore] = useState(false);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [reloadKey, setReloadKey] = useState(0);

  const requestId = useRef(0);

  const firstName =
    user?.fullName?.split(" ")[0] || "Explorer";

  useEffect(() => {

    const currentRequest = ++requestId.current;

    const loadFeed = async () => {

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

        setPosts(data.content);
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
    };

    loadFeed();

    return () => {
      requestId.current++;
    };

  }, [selectedWorld, reloadKey]);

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

      setPosts((previous) => {

        const existingIds = new Set(
          previous.map((post) => post.id)
        );

        return [
          ...previous,
          ...data.content.filter(
            (post) => !existingIds.has(post.id)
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

  const refreshFeed = () => {
    setReloadKey((previous) => previous + 1);
  };

  const handlePostCreated = () => {
    refreshFeed();
  };

  const handlePostUpdated = () => {
    refreshFeed();
  };

  const handlePostDeleted = () => {
    refreshFeed();
  };

  return (

    <div className="wv-dashboard">

      <Sidebar
        selectedWorld={selectedWorld}
        onSelectWorld={setSelectedWorld}
      />

      <div className="wv-main-layout">

        <Topbar />

        <div className="wv-dashboard-content">

          <main className="wv-feed">

            <section className="wv-welcome">

              <div>

                <small>YOUR UNIVERSE AWAITS</small>

                <h1>
                  Welcome back, {firstName}! ✨
                </h1>

                <p>
                  The world is bigger than your feed.
                </p>

                <span>
                  Discover. Experience. Connect.
                </span>

              </div>

              <Orbit size={85} />

            </section>

            <div className="wv-section-heading">

              <h2>Explore your worlds</h2>

              <Sparkles
                size={20}
                color="#A78BFA"
              />

            </div>

            <section className="wv-world-grid">

              {worlds.map((world) => {

                const Icon = world.icon;

                return (

                  <button
                    key={world.value}
                    className={`wv-world-card ${
                      selectedWorld === world.value
                        ? "selected"
                        : ""
                    }`}
                    style={{
                      "--world-color": world.color,
                    }}
                    onClick={() =>
                      setSelectedWorld(world.value)
                    }
                  >

                    <Icon size={30} />

                    <strong>{world.name}</strong>

                    <small>
                      {world.description}
                    </small>

                  </button>

                );
              })}

            </section>

            <PostComposer
              selectedWorld={selectedWorld}
              onPostCreated={handlePostCreated}
            />

            <div className="wv-section-heading">

              <h2>Experience Feed</h2>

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

              {worlds.map((world) => (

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
                  {world.name}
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

            {!loading &&
              !error &&
              posts.length === 0 && (

                <div className="wv-panel wv-empty">

                  <Sparkles
                    size={40}
                    color="#A78BFA"
                  />

                  <h3>Your universe is waiting</h3>

                  <p>
                    Be the first to share an experience
                    in this world.
                  </p>

                </div>

              )}

            {posts.map((post) => (

              <PostCard
                key={post.id}
                post={post}
                onUpdated={handlePostUpdated}
                onDeleted={handlePostDeleted}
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

          <RightSidebar />

        </div>

      </div>

    </div>
  );
}