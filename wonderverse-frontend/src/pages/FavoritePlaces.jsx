import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  Heart,
  ArrowLeft,
  Compass,
  LoaderCircle,
} from "lucide-react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import RightSidebar from "../components/dashboard/RightSidebar";

import DestinationCard from
  "../components/explore/DestinationCard";

import {
  getFavoritePlaces,
} from "../api/exploreExpansionApi";

import "../styles/explore.css";
import "../styles/exploreExpansion.css";

export default function FavoritePlaces() {

  const [places, setPlaces] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [reload, setReload] = useState(0);

  useEffect(() => {

    let active = true;

    setLoading(true);
    setError("");

    getFavoritePlaces()

      .then(data => {
        if (active) setPlaces(data);
      })

      .catch(() => {

        if (active) {
          setError("Unable to load your favourite places.");
        }
      })

      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };

  }, [reload]);

  const handleFavoriteChanged = result => {

    if (!result.favorite) {

      setPlaces(previous =>
        previous.filter(
          item => item.id !== result.destinationId
        )
      );
    }
  };

  return (

    <div className="wv-dashboard">

      <Sidebar />

      <div className="wv-main-layout">

        <Topbar />

        <div className="wv-dashboard-content">

          <main className="wv-feed explore-page ex-expanded">

            <Link
              className="explore-back"
              to="/explore"
            >

              <ArrowLeft size={18} />

              Back to Explore

            </Link>

            <section className="ex-favorites-hero">

              <Heart size={38} />

              <h1>Places close to your heart.</h1>

              <p>

                Your personal collection of extraordinary
                places and future adventures.

              </p>

              <strong>

                {loading || error ? "—" : places.length}

                {" "}saved places

              </strong>

            </section>

            {loading ? (

              <div className="wv-panel explore-empty">

                <LoaderCircle className="spin" size={32} />

                Loading your collection...

              </div>

            ) : error ? (

              <div className="wv-panel explore-empty">

                <p>{error}</p>

                <button
                  className="explore-button"
                  onClick={() => setReload(value => value + 1)}
                >

                  Try again

                </button>

              </div>

            ) : places.length === 0 ? (

              <div className="wv-panel explore-empty">

                <Compass size={45} />

                <h3>Your journey starts here</h3>

                <p>

                  Save destinations using the heart button
                  to build your travel wishlist.

                </p>

                <Link
                  className="explore-button"
                  to="/explore?tab=destinations"
                >

                  Discover destinations

                </Link>

              </div>

            ) : (

              <div className="ex-destination-grid">

                {places.map(item => (

                  <DestinationCard
                    key={item.id}
                    destination={item}
                    onFavoriteChanged={handleFavoriteChanged}
                  />

                ))}

              </div>

            )}

          </main>

          <RightSidebar />

        </div>

      </div>

    </div>
  );
}