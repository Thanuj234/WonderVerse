import {
  useState,
  useRef,
  useEffect,
} from "react";

import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  Search,
  Bell,
  Orbit,
  Sun,
  Moon,
  MessageCircle,
  UserPlus,
  CheckCircle2,
  X,
} from "lucide-react";

import Avatar from "../Avatar";

import { useAuth } from "../../context/AuthContext";

import { searchUsers } from "../../api/profileApi";

import useConnectionStats from
  "../../hooks/useConnectionStats";

import {
  getTheme,
  applyTheme,
} from "../../utils/theme";

import "../../styles/integration.css";

export default function Topbar() {

  const { user } = useAuth();

  const location = useLocation();

  const { stats, error: notificationError } =
    useConnectionStats();

  const [theme, setTheme] = useState(getTheme);

  const [showNotifications, setShowNotifications] =
    useState(false);

  const [keyword, setKeyword] = useState("");

  const [results, setResults] = useState([]);

  const [searched, setSearched] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const searchId = useRef(0);

  const notificationRef = useRef(null);

  const notificationCount =
    stats?.totalNotifications || 0;

  useEffect(() => {

    setShowNotifications(false);

    setSearched(false);

  }, [location.pathname, location.search]);

  useEffect(() => {

    const closeOutside = event => {

      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {

        setShowNotifications(false);
      }
    };

    const closeOnEscape = event => {

      if (event.key === "Escape") {

        setShowNotifications(false);

        setSearched(false);
      }
    };

    document.addEventListener(
      "pointerdown",
      closeOutside
    );

    document.addEventListener(
      "keydown",
      closeOnEscape
    );

    return () => {

      document.removeEventListener(
        "pointerdown",
        closeOutside
      );

      document.removeEventListener(
        "keydown",
        closeOnEscape
      );
    };

  }, []);

  const handleSearch = async event => {

    event.preventDefault();

    if (keyword.trim().length < 2) return;

    const currentId = ++searchId.current;

    setLoading(true);

    setError("");

    try {

      const data = await searchUsers(
        keyword.trim()
      );

      if (currentId !== searchId.current) return;

      setResults(data);

      setSearched(true);

    } catch {

      if (currentId !== searchId.current) return;

      setResults([]);

      setSearched(false);

      setError("Unable to search users.");

    } finally {

      if (currentId === searchId.current) {

        setLoading(false);
      }
    }
  };

  const changeTheme = () => {

    const nextTheme =
      theme === "dark" ? "light" : "dark";

    setTheme(applyTheme(nextTheme));
  };

  return (

    <header className="wv-topbar">

      <Link
        to="/home"
        className="wv-mobile-brand"
      >

        <Orbit color="#A78BFA" size={30} />

      </Link>

      <div className="wv-search-container">

        <form
          className="wv-search"
          onSubmit={handleSearch}
        >

          <Search size={19} />

          <input
            value={keyword}
            onChange={event => {

              searchId.current++;

              setKeyword(event.target.value);

              setSearched(false);

              setLoading(false);

              setError("");
            }}
            placeholder="Find explorers..."
            aria-label="Search users"
          />

          <button
            type="submit"
            disabled={loading}
          >

            {loading ? "..." : "Search"}

          </button>

        </form>

        {error && <p>{error}</p>}

        {searched && (

          <div className="wv-search-results">

            <button
              className="wv-secondary-button"
              onClick={() => setSearched(false)}
            >

              Close

            </button>

            {results.length === 0 && (

              <p>No users found.</p>

            )}

            {results.map(person => (

              <Link
                key={person.id}
                to={`/profile/${person.username}`}
                className="wv-search-user"
                onClick={() => {

                  setSearched(false);

                  setKeyword("");
                }}
              >

                <Avatar
                  name={person.fullName}
                  image={person.profileImageUrl}
                  size={36}
                />

                <div>

                  <strong>{person.fullName}</strong>

                  <small>@{person.username}</small>

                </div>

              </Link>

            ))}

          </div>

        )}

      </div>

      <div className="wv-top-actions">

        <button
          className="wv-icon-button"
          onClick={changeTheme}
          aria-label="Toggle theme"
          title="Toggle theme"
        >

          {theme === "dark"
            ? <Sun size={21} />
            : <Moon size={21} />}

        </button>

        <Link
          to="/messages"
          className="wv-icon-button integration-icon"
          title="Messages"
          aria-label="Messages"
        >

          <MessageCircle size={21} />

          {stats?.unreadMessages > 0 && (

            <span className="integration-count">

              {Math.min(stats.unreadMessages, 99)}

            </span>

          )}

        </Link>

        <div
          className="integration-notification-wrapper"
          ref={notificationRef}
        >

          <button
            className="wv-icon-button integration-icon"
            onClick={() =>
              setShowNotifications(value => !value)
            }
            aria-label="Notifications"
            aria-expanded={showNotifications}
          >

            <Bell size={21} />

            {notificationCount > 0 && (

              <span className="integration-count">

                {Math.min(notificationCount, 99)}

              </span>

            )}

          </button>

          {showNotifications && (

            <div className="integration-notifications">

              <div className="integration-notification-header">

                <h3>Notifications</h3>

                <button
                  className="wv-icon-button"
                  onClick={() =>
                    setShowNotifications(false)
                  }
                  aria-label="Close notifications"
                >

                  <X size={17} />

                </button>

              </div>

              {notificationError && (

                <p className="integration-muted">

                  Unable to refresh notifications.

                </p>

              )}

              {!stats && !notificationError && (

                <p className="integration-muted">

                  Loading notifications...

                </p>

              )}

              {stats &&
                notificationCount === 0 && (

                  <div className="integration-notification-empty">

                    <CheckCircle2
                      size={32}
                      color="#2DD4BF"
                    />

                    <strong>You're all caught up!</strong>

                    <small>No pending notifications.</small>

                  </div>

                )}

              {stats?.requests.map(item => (

                <Link
                  key={item.id}
                  to="/connect?tab=REQUESTS"
                  className="integration-notification-item"
                  onClick={() =>
                    setShowNotifications(false)
                  }
                >

                  <Avatar
                    name={item.person.fullName}
                    image={item.person.profileImageUrl}
                    size={38}
                  />

                  <div>

                    <strong>
                      {item.person.fullName}
                    </strong>

                    <small>
                      Sent you a friend request
                    </small>

                  </div>

                  <UserPlus
                    size={17}
                    color="#2DD4BF"
                  />

                </Link>

              ))}

              {stats?.friends
                .filter(item => item.unreadMessages > 0)
                .map(item => (

                  <Link
                    key={item.id}
                    to="/messages"
                    className="integration-notification-item"
                    onClick={() =>
                      setShowNotifications(false)
                    }
                  >

                    <Avatar
                      name={item.person.fullName}
                      image={item.person.profileImageUrl}
                      size={38}
                    />

                    <div>

                      <strong>
                        {item.person.fullName}
                      </strong>

                      <small>

                        {item.unreadMessages} unread messages

                      </small>

                    </div>

                    <MessageCircle
                      size={17}
                      color="#A78BFA"
                    />

                  </Link>

                ))}

            </div>

          )}

        </div>

        <Link
          to="/profile"
          className="wv-profile-link"
        >

          <Avatar
            name={user?.fullName}
            image={user?.profileImageUrl}
            size={38}
          />

          <span>{user?.fullName}</span>

        </Link>

      </div>

    </header>
  );
}