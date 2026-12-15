import { useEffect, useState } from "react";

import {
  Link,
  useParams,
  useNavigate,
} from "react-router-dom";

import { motion } from "framer-motion";
import "../styles/exploreExpansion.css";

import {
  ArrowLeft,
  Globe,
  MapPin,
  Languages,
  Landmark,
  Utensils,
  PartyPopper,
  Lightbulb,
  LoaderCircle,
} from "lucide-react";

import Sidebar from "../components/dashboard/Sidebar";

import Topbar from "../components/dashboard/Topbar";

import RightSidebar from "../components/dashboard/RightSidebar";

import CulturalExperiences from
  "../components/explore/CulturalExperiences";

import {
  getCountryDetails,
} from "../api/exploreApi";

import "../styles/explore.css";

const flags = Object.fromEntries(
  [
    "IN", "JP", "IT", "BR", "KR", "NO", "FR", "AU",
    "CN", "TH", "ID", "CH", "GR", "ES", "US", "CA",
    "MX", "PE", "AR", "EG", "KE", "MA", "NZ", "FJ",
  ].map(code => [
    code,
    String.fromCodePoint(
      ...[...code].map(
        character => 127397 + character.charCodeAt(0)
      )
    ),
  ])
);

export default function CountryDetails() {

  const { countryCode } = useParams();

  const navigate = useNavigate();

  const [country, setCountry] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [imageFailed, setImageFailed] =
    useState(false);

  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {

    let active = true;

    setLoading(true);

    setError("");

    setCountry(null);

    setImageFailed(false);

    getCountryDetails(countryCode)

      .then(data => {

        if (active) {

          setCountry(data);
        }
      })

      .catch(error => {

        if (active) {

          setError(

            error.response?.data?.message ||

            "Unable to load country details."
          );
        }
      })

      .finally(() => {

        if (active) {

          setLoading(false);
        }
      });

    return () => {

      active = false;
    };

  }, [countryCode, reloadKey]);

  const sections = country ? [

    {
      title: "Culture & Heritage",
      icon: Landmark,
      content: country.culture,
      color: "#A78BFA",
    },

    {
      title: "Food & Flavors",
      icon: Utensils,
      content: country.food,
      color: "#FB923C",
    },

    {
      title: "Famous Landmarks",
      icon: MapPin,
      content: country.landmarks,
      color: "#38BDF8",
    },

    {
      title: "Traditions & Festivals",
      icon: PartyPopper,
      content: country.traditions,
      color: "#F472B6",
    },

  ] : [];

  return (

    <div className="wv-dashboard">

      <Sidebar
        selectedWorld="EXPLORE"
        onSelectWorld={() => navigate("/home")}
      />

      <div className="wv-main-layout">

        <Topbar />

        <div className="wv-dashboard-content">

          <main className="wv-feed explore-page">

            <Link
              to="/explore"
              className="explore-back"
            >

              <ArrowLeft size={19} />

              Back to Explore

            </Link>

            {loading && (

              <div className="wv-panel explore-empty">

                <LoaderCircle
                  size={35}
                  className="spin"
                />

                <p>Opening your destination...</p>

              </div>

            )}

            {!loading && error && (

              <div className="wv-panel explore-empty">

                <Globe size={45} />

                <h3>{error}</h3>

                <button
                  type="button"
                  className="explore-button"
                  onClick={() =>
                    setReloadKey(value => value + 1)
                  }
                >

                  Try Again

                </button>

              </div>

            )}

            {!loading && !error && country && (

              <>

                {/* Country banner */}

                <motion.section
                  className="explore-detail-hero"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                >

                  <div className="explore-detail-image">

                    {country.imageUrl && !imageFailed ? (

                      <img
                        src={country.imageUrl}
                        alt={country.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImageFailed(true)
                        }
                      />

                    ) : (

                      <div className="explore-image-fallback">

                        <Globe size={100} />

                      </div>

                    )}

                    <div className="explore-detail-overlay" />

                    <div className="explore-detail-title">

                      <span>{country.continent}</span>

                      <h1>

                        {flags[country.countryCode]}

                        {" "}

                        {country.name}

                      </h1>

                      <p>{country.tagline}</p>

                    </div>

                  </div>

                  <div className="explore-detail-info">

                    <div>

                      <MapPin size={22} />

                      <div>

                        <small>Capital</small>

                        <strong>{country.capital}</strong>

                      </div>

                    </div>

                    <div>

                      <Languages size={22} />

                      <div>

                        <small>Language</small>

                        <strong>{country.language}</strong>

                      </div>

                    </div>

                    <div>

                      <Globe size={22} />

                      <div>

                        <small>Continent</small>

                        <strong>{country.continent}</strong>

                      </div>

                    </div>

                  </div>

                </motion.section>

                {/* Country introduction */}

                <section className="wv-panel explore-about">

  <h2>Welcome to {country.name}</h2>

  <p>{country.description}</p>

  <div
    className="ex-detail-actions"
    style={{ marginTop: 20 }}
  >

    <Link
      className="explore-button"
      to={
        `/explore?tab=destinations&countryCode=` +
        country.countryCode
      }
    >

      Discover places in {country.name}

    </Link>

    <Link
      className="wv-secondary-button"
      to={
        `/explore?tab=stories&countryCode=` +
        country.countryCode
      }
    >

      Cultural stories

    </Link>

  </div>

</section>

                {/* Culture, food, landmarks and traditions */}

                <div className="explore-info-grid">

                  {sections.map(section => {

                    const Icon = section.icon;

                    return (

                      <motion.article
                        key={section.title}
                        className="wv-panel explore-info-card"
                        whileHover={{ y: -3 }}
                      >

                        <div
                          className="explore-info-icon"
                          style={{
                            color: section.color,
                            background: `${section.color}15`,
                          }}
                        >

                          <Icon size={26} />

                        </div>

                        <h3>{section.title}</h3>

                        <p>{section.content}</p>

                      </motion.article>

                    );
                  })}

                </div>

                {/* Fun fact */}

                <section className="explore-fun-fact">

                  <Lightbulb size={30} />

                  <div>

                    <h3>Did you know?</h3>

                    <p>{country.funFact}</p>

                  </div>

                </section>

                {/* NEW: Working cultural experiences */}

                <CulturalExperiences
                  key={country.countryCode}
                  countryCode={country.countryCode}
                  countryName={country.name}
                />

              </>

            )}

          </main>

          <RightSidebar />

        </div>

      </div>

    </div>
  );
}