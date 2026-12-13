import { useState } from "react";

import { Link } from "react-router-dom";

import { motion } from "framer-motion";

import {
  Globe,
  MapPin,
  ArrowRight,
} from "lucide-react";

const flags = {

  IN: "🇮🇳",
  JP: "🇯🇵",
  IT: "🇮🇹",
  BR: "🇧🇷",
  KR: "🇰🇷",
  NO: "🇳🇴",
  FR: "🇫🇷",
  AU: "🇦🇺",
};

export default function CountryCard({ country }) {

  const [imageFailed, setImageFailed] =
    useState(false);

  return (

    <motion.article
      className="explore-country-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
    >

      <Link
        to={`/explore/${country.countryCode}`}
        className="explore-country-link"
      >

        <div className="explore-country-image">

          {country.imageUrl && !imageFailed ? (

            <img
              src={country.imageUrl}
              alt={country.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
            />

          ) : (

            <div className="explore-image-fallback">

              <Globe size={65} />

            </div>

          )}

          <span className="explore-continent-tag">

            {country.continent}

          </span>

        </div>

        <div className="explore-country-content">

          <h2>

            <span>

              {flags[country.countryCode] || "🌍"}

            </span>

            {country.name}

          </h2>

          <div className="explore-capital">

            <MapPin size={14} />

            {country.capital}

          </div>

          <p>{country.tagline}</p>

          <div className="explore-card-footer">

            <span>Discover country</span>

            <ArrowRight size={18} />

          </div>

        </div>

      </Link>

    </motion.article>
  );
}