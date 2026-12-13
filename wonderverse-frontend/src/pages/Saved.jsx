import {
  useEffect,
  useState,
  useRef,
} from "react";

import {
  useNavigate,
  Link,
} from "react-router-dom";

import {
  Bookmark,
  BookmarkCheck,
  Lock,
  LoaderCircle,
  Sparkles,
} from "lucide-react";

import { motion } from "framer-motion";

import Sidebar, {
  worlds,
} from "../components/dashboard/Sidebar";

import Topbar from "../components/dashboard/Topbar";

import RightSidebar from "../components/dashboard/RightSidebar";

import PostCard from "../components/dashboard/PostCard";

import {
  getSavedPosts,
  getSavedCount,
} from "../api/bookmarkApi";

import "../styles/bookmarks.css";

export default function Saved() {

  const navigate = useNavigate();

  const [selectedWorld, setSelectedWorld] =
    useState("");

  const [posts, setPosts] = useState([]);

  const [totalSaved, setTotalSaved] = useState(null);

  const [page, setPage] = useState(0);

  const [hasMore, setHasMore] = useState(false);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [reloadKey, setReloadKey] = useState(0);

  const requestId = useRef(0);

  // Load saved experiences

  useEffect(() => {

    const currentRequest = ++requestId.current;

    const loadSaved = async () => {

      setLoading(true);

      setError("");

      setPosts([]);

      setPage(0);

      setHasMore(false);

      try {

        const [data, count] = await Promise.all([

          getSavedPosts(
            selectedWorld,
            0,
            10
          ),

          getSavedCount(),
        ]);

        if (
          currentRequest !== requestId.current
        ) return;

        setPosts(data.content || []);

        setHasMore(!data.last);

        setTotalSaved(count.totalSaved);

      } catch (error) {

        if (
          currentRequest === requestId.current
        ) {

          setError(

            error.response?.data?.message ||

            "Unable to load saved experiences."
          );
        }

      } finally {

        if (
          currentRequest === requestId.current
        ) {

          setLoading(false);
        }
      }
    };

    loadSaved();

    return () => {

      requestId.current++;
    };

  }, [selectedWorld, reloadKey]);

  // Reload saved collection

  const refreshSaved = () => {

    setReloadKey(
      (previous) => previous + 1
    );
  };

  // Load additional saved posts

  const loadMore = async () => {

    if (loading || !hasMore) return;

    const currentRequest = requestId.current;

    setLoading(true);

    try {

      const data = await getSavedPosts(

        selectedWorld,

        page + 1,

        10
      );

      if (
        currentRequest !== requestId.current
      ) return;

      setPosts((previous) => {

        const existingIds = new Set(

          previous.map((post) => post.id)
        );

        const newPosts =
          (data.content || []).filter(

            (post) => !existingIds.has(post.id)
          );

        return [

          ...previous,

          ...newPosts,
        ];
      });

      setPage(page + 1);

      setHasMore(!data.last);

    } catch {

      if (
        currentRequest === requestId.current
      ) {

        setError(
          "Unable to load more experiences."
        );
      }

    } finally {

      if (
        currentRequest === requestId.current
      ) {

        setLoading(false);
      }
    }
  };

  // Handle unsaving from Saved page

  const handleBookmarkChanged = (
    postId,
    saved,
    total
  ) => {

    setTotalSaved(total);

    if (!saved) {

      setPosts((previous) =>

        previous.filter(
          (post) => post.id !== postId
        )
      );

      refreshSaved();
    }
  };

  // Handle post update

  const handlePostUpdated = (updated) => {

    setPosts((previous) =>

      previous.map((post) =>

        post.id === updated.id

          ? updated

          : post
      )
    );

    refreshSaved();
  };

  // Handle post deletion

  const handlePostDeleted = (postId) => {

    setPosts((previous) =>

      previous.filter(
        (post) => post.id !== postId
      )
    );

    refreshSaved();
  };

  // Navigate from sidebar to Home

  const handleSidebarWorld = (world) => {

    navigate(

      world

        ? `/home?world=${world}`

        : "/home"
    );
  };

  return (

    <div className="wv-dashboard">

      <Sidebar
        selectedWorld=""
        onSelectWorld={handleSidebarWorld}
      />

      <div className="wv-main-layout">

        <Topbar />

        <div className="wv-dashboard-content">

          <main className="wv-feed">

            {/* Saved experiences header */}

            <motion.section
              className="wv-saved-hero"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
            >

              <div className="wv-saved-hero-icon">

                <BookmarkCheck size={32} />

              </div>

              <div>

                <span className="wv-saved-eyebrow">

                  YOUR PERSONAL COLLECTION

                </span>

                <h1>Saved Experiences</h1>

                <p>

                  Rediscover the moments, ideas
                  and adventures that inspired you.

                </p>

                <div className="wv-saved-stat">

                  <strong>

                    {totalSaved ?? "—"}

                  </strong>

                  <span>Saved experiences</span>

                </div>

              </div>

              <Bookmark
                size={130}
                className="wv-saved-decoration"
              />

            </motion.section>

            {/* Privacy message */}

            <div className="wv-saved-privacy">

              <Lock size={15} />

              Your saved experiences are private
              and visible only to you.

            </div>

            {/* Filter section */}

            <section className="wv-panel">

              <div className="wv-saved-filter-heading">

                <h3>Explore your collection</h3>

                <button
                  type="button"
                  className="wv-secondary-button"
                  onClick={refreshSaved}
                  disabled={loading}
                >

                  Refresh

                </button>

              </div>

              <div className="wv-saved-filters">

                <button
                  type="button"
                  className={
                    selectedWorld === ""
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setSelectedWorld("")
                  }
                >

                  <Sparkles size={16} />

                  All Worlds

                </button>

                {worlds.map((world) => {

                  const Icon = world.icon;

                  return (

                    <button
                      type="button"
                      key={world.value}
                      className={
                        selectedWorld === world.value
                          ? "active"
                          : ""
                      }
                      style={{
                        "--world-color": world.color,
                      }}
                      onClick={() =>
                        setSelectedWorld(world.value)
                      }
                    >

                      <Icon size={16} />

                      {world.name}

                    </button>

                  );
                })}

              </div>

            </section>

            {/* Error */}

            {error && (

              <div className="wv-panel wv-saved-error">

                <p>{error}</p>

                <button
                  type="button"
                  className="wv-secondary-button"
                  onClick={refreshSaved}
                >

                  Retry

                </button>

              </div>

            )}

            {/* Empty state */}

            {!loading &&
              !error &&
              posts.length === 0 && (

                <div className="wv-panel wv-saved-empty">

                  <div className="wv-saved-empty-icon">

                    <Bookmark size={38} />

                  </div>

                  <h2>No saved experiences yet</h2>

                  <p>

                    {selectedWorld

                      ? "You haven't saved experiences from this world."

                      : "Save interesting posts and inspiring experiences to build your personal collection."}

                  </p>

                  {selectedWorld ? (

                    <button
                      type="button"
                      className="wv-primary-button"
                      onClick={() =>
                        setSelectedWorld("")
                      }
                    >

                      View all worlds

                    </button>

                  ) : (

                    <Link
                      to="/home"
                      className="wv-primary-button"
                    >

                      Discover experiences

                    </Link>

                  )}

                </div>

              )}

            {/* Saved posts */}

            {posts.map((post) => (

              <PostCard
                key={post.id}
                post={post}
                onUpdated={handlePostUpdated}
                onDeleted={handlePostDeleted}
                onBookmarkChanged={
                  handleBookmarkChanged
                }
              />

            ))}

            {/* Loading indicator */}

            {loading && (

              <div className="wv-saved-loading">

                <LoaderCircle
                  size={22}
                  className="spin"
                />

                Loading saved experiences...

              </div>

            )}

            {/* Pagination */}

            {hasMore && !loading && !error && (

              <button
                type="button"
                className="wv-secondary-button"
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