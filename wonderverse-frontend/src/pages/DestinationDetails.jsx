import { useEffect, useState } from "react";

import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Globe,
  Heart,
  MapPin,
  Calendar,
  Compass,
  Share2,
  LoaderCircle,
} from "lucide-react";

import toast from "react-hot-toast";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import RightSidebar from "../components/dashboard/RightSidebar";

import ShareDestinationModal from
  "../components/explore/ShareDestinationModal";

import {
  getDestination,
  saveFavoritePlace,
  removeFavoritePlace,
} from "../api/exploreExpansionApi";

import "../styles/explore.css";
import "../styles/exploreExpansion.css";

export default function DestinationDetails() {

  const { id } = useParams();

  const [destination, setDestination] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [busy, setBusy] = useState(false);

  const [imageFailed, setImageFailed] = useState(false);

  const [sharing, setSharing] = useState(false);

  useEffect(() => {

    let active = true;

    setLoading(true);
    setError("");
    setImageFailed(false);
    setDestination(null);
    setSharing(false);

    getDestination(id)

      .then(data => {
        if (active) setDestination(data);
      })

      .catch(error => {

        if (active) {

          setError(
            error.response?.data?.message ||
            "Destination could not be loaded."
          );
        }
      })

      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };

  }, [id]);

  const toggleFavorite = async () => {

    if (busy || !destination) return;

    setBusy(true);

    try {

      const result = destination.favorite
        ? await removeFavoritePlace(destination.id)
        : await saveFavoritePlace(destination.id);

      setDestination(previous =>
        previous?.id === result.destinationId
          ? { ...previous, favorite: result.favorite }
          : previous
      );

      toast.success(
        result.favorite
          ? "Saved to your travel wishlist!"
          : "Removed from favourites."
      );

    } catch {

      toast.error("Unable to update favourites.");

    } finally {
      setBusy(false);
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
              to="/explore?tab=destinations"
            >

              <ArrowLeft size={18} />

              Back to destinations

            </Link>

            {loading && (

              <div className="wv-panel explore-empty">

                <LoaderCircle className="spin" size={35} />

                Opening destination...

              </div>

            )}

            {error && (

              <div className="wv-panel explore-empty">

                {error}

              </div>

            )}

            {!loading && destination && (

              <>

                <section className="explore-detail-hero">

                  <div className="explore-detail-image">

                    {destination.imageUrl && !imageFailed ? (

                      <img
                        src={destination.imageUrl}
                        alt={destination.name}
                        onError={() => setImageFailed(true)}
                      />

                    ) : (

                      <div className="ex-image-fallback">

                        <Globe size={90} />

                      </div>

                    )}

                    <div className="explore-detail-overlay" />

                    <div className="explore-detail-title">

                      <span>{destination.countryName}</span>

                      <h1>{destination.name}</h1>

                      <p>

                        {destination.location} ·

                        {" "}

                        {destination.category.replaceAll("_", " ")}

                      </p>

                    </div>

                  </div>

                </section>

                <div className="ex-detail-actions">

                  <button
                    className="wv-secondary-button"
                    onClick={toggleFavorite}
                    disabled={busy}
                  >

                    <Heart
                      size={18}
                      fill={
                        destination.favorite
                          ? "currentColor"
                          : "none"
                      }
                    />

                    {destination.favorite
                      ? "Saved to favourites"
                      : "Save favourite"}

                  </button>

                  <button
                    className="wv-primary-button"
                    onClick={() => setSharing(true)}
                  >

                    <Share2 size={18} />

                    Share discovery

                  </button>

                </div>

                <section className="wv-panel explore-about">

                  <h2>Discover {destination.name}</h2>

                  <p>{destination.description}</p>

                </section>

                <div className="explore-info-grid">

                  <section className="wv-panel explore-info-card">

                    <MapPin size={26} />

                    <h3>Location</h3>

                    <p>{destination.location}</p>

                    <Link
                      className="ex-discover-link"
                      to={`/explore/${destination.countryCode}`}
                    >

                      Explore {destination.countryName}

                    </Link>

                  </section>

                  <section className="wv-panel explore-info-card">

                    <Calendar size={26} />

                    <h3>Planning a visit</h3>

                    <p>{destination.bestTimeToVisit}</p>

                  </section>

                </div>

                <section className="wv-panel explore-about">

                  <h2>

                    <Compass size={22} />

                    {" "}Things to discover

                  </h2>

                  <p>{destination.thingsToDo}</p>

                </section>

                {destination.funFact && (

                  <section className="explore-fun-fact">

                    <div>

                      <h3>Did you know?</h3>

                      <p>{destination.funFact}</p>

                    </div>

                  </section>

                )}

                {sharing && (

                  <ShareDestinationModal
                    destination={destination}
                    onClose={() => setSharing(false)}
                  />

                )}

              </>

            )}

          </main>

          <RightSidebar />

        </div>

      </div>

    </div>
  );
}