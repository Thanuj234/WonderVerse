import { useState } from "react";

import { Link } from "react-router-dom";

import {
  Heart,
  MapPin,
  ArrowRight,
  Globe,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  saveFavoritePlace,
  removeFavoritePlace,
} from "../../api/exploreExpansionApi";

export default function DestinationCard({
  destination,
  onFavoriteChanged,
}) {

  const [busy, setBusy] = useState(false);

  const [imageFailed, setImageFailed] = useState(false);

  const toggleFavorite = async () => {

    if (busy) return;

    setBusy(true);

    try {

      const result = destination.favorite
        ? await removeFavoritePlace(destination.id)
        : await saveFavoritePlace(destination.id);

      onFavoriteChanged?.(result);

      toast.success(
        result.favorite
          ? "Added to your favourite places!"
          : "Removed from favourites."
      );

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to update favourites."
      );

    } finally {
      setBusy(false);
    }
  };

  return (

    <article className="ex-destination-card">

      <div className="ex-destination-image">

        {destination.imageUrl && !imageFailed ? (

          <img
            src={destination.imageUrl}
            alt={destination.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />

        ) : (

          <div className="ex-image-fallback">

            <Globe size={45} />

            <span>{destination.countryName}</span>

          </div>

        )}

        <span className="ex-country-tag">
          {destination.countryName}
        </span>

        <button
          type="button"
          className={
            `ex-heart ${destination.favorite ? "saved" : ""}`
          }
          disabled={busy}
          onClick={toggleFavorite}
          aria-label={
            destination.favorite
              ? "Remove from favourites"
              : "Save to favourites"
          }
          aria-pressed={destination.favorite}
        >

          <Heart
            size={20}
            fill={destination.favorite ? "currentColor" : "none"}
          />

        </button>

      </div>

      <div className="ex-destination-body">

        <small className="ex-category">
          {destination.category.replaceAll("_", " ")}
        </small>

        <h3>{destination.name}</h3>

        <span className="ex-location">

          <MapPin size={14} />

          {destination.location}

        </span>

        <p>{destination.description}</p>

        <Link
          className="ex-discover-link"
          to={`/explore/destinations/${destination.id}`}
        >

          Discover place

          <ArrowRight size={16} />

        </Link>

      </div>

    </article>
  );
}