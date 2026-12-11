import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Search,
  Bell,
  Orbit,
} from "lucide-react";

import Avatar from "../Avatar";

import { useAuth } from "../../context/AuthContext";

import { searchUsers } from "../../api/profileApi";

export default function Topbar() {

  const { user } = useAuth();

  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (event) => {

    event.preventDefault();

    if (keyword.trim().length < 2) {
      return;
    }

    setLoading(true);
    setError("");

    try {

      const data = await searchUsers(keyword);

      setResults(data);
      setSearched(true);

    } catch {

      setResults([]);
      setSearched(false);
      setError("Unable to search users.");

    } finally {

      setLoading(false);
    }
  };

  return (

    <header className="wv-topbar">

      <Link to="/home" className="wv-mobile-brand">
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
            onChange={(event) => {
              setKeyword(event.target.value);
              setSearched(false);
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

            {results.map((person) => (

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
          disabled
          title="Notifications coming soon"
        >
          <Bell size={21} />
        </button>

        <Link
          to="/profile"
          className="wv-profile-link"
        >

          <Avatar
            name={user?.fullName}
            image={
              user?.profileImageUrl ||
              user?.profileImage
            }
            size={38}
          />

          <span>{user?.fullName}</span>

        </Link>

      </div>

    </header>
  );
}