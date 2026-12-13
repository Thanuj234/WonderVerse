import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import { motion } from "framer-motion";

import {
  Globe,
  Search,
  Compass,
  Map,
  Sparkles,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import RightSidebar from "../components/dashboard/RightSidebar";

import CountryCard from "../components/explore/CountryCard";

import {
  getCountries,
  getContinents,
} from "../api/exploreApi";

import "../styles/explore.css";

export default function ExploreWorld() {

  const navigate = useNavigate();

  const [countries, setCountries] = useState([]);

  const [continents, setContinents] = useState([]);

  const [selectedContinent, setSelectedContinent] =
    useState("ALL");

  const [keyword, setKeyword] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [continentError, setContinentError] =
    useState("");

  const [reloadKey, setReloadKey] = useState(0);

  // Load continent filters

  useEffect(() => {

    let active = true;

    getContinents()

      .then(data => {

        if (active) {

          setContinents(data);

          setContinentError("");
        }
      })

      .catch(() => {

        if (active) {

          setContinentError(
            "Continent filters could not be loaded."
          );
        }
      });

    return () => {

      active = false;
    };

  }, [reloadKey]);

  // Load countries with search and filter

  useEffect(() => {

    let active = true;

    setLoading(true);

    setError("");

    const timer = setTimeout(async () => {

      try {

        const data = await getCountries(
          selectedContinent,
          keyword
        );

        if (active) {

          setCountries(data);
        }

      } catch (error) {

        if (active) {

          setError(

            error.response?.data?.message ||

            "Unable to load countries"
          );
        }

      } finally {

        if (active) {

          setLoading(false);
        }
      }

    }, 300);

    return () => {

      active = false;

      clearTimeout(timer);
    };

  }, [selectedContinent, keyword, reloadKey]);

  const resetFilters = () => {

    setSelectedContinent("ALL");

    setKeyword("");
  };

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

            {/* Explore hero */}

            <motion.section
              className="explore-hero"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >

              <Globe
                className="explore-hero-decoration"
                size={230}
              />

              <div className="explore-eyebrow">

                <Globe size={17} />

                EXPLORE WORLD

              </div>

              <h1>Beyond your borders.</h1>

              <p>

                Discover extraordinary places,
                experience different cultures and
                see the world through new perspectives.

              </p>

              <div className="explore-hero-stats">

                <div>

                  <Compass size={22} />

                  <strong>8</strong>

                  <span>Destinations</span>

                </div>

                <div>

                  <Map size={22} />

                  <strong>{continents.length}</strong>

                  <span>Continents</span>

                </div>

                <div>

                  <Sparkles size={22} />

                  <strong>∞</strong>

                  <span>Curiosity</span>

                </div>

              </div>

            </motion.section>

            {/* Search */}

            <section className="wv-panel explore-search-panel">

              <div className="explore-search">

                <Search size={20} />

                <input
                  type="search"
                  placeholder="Search your next destination..."
                  value={keyword}
                  onChange={event =>
                    setKeyword(event.target.value)
                  }
                  maxLength={100}
                />

              </div>

              <div className="explore-filters">

                {["ALL", ...continents].map(continent => (

                  <button
                    key={continent}
                    type="button"
                    className={
                      selectedContinent === continent
                        ? "active"
                        : ""
                    }
                    onClick={() =>
                      setSelectedContinent(continent)
                    }
                  >

                    {continent === "ALL"
                      ? "All Countries"
                      : continent}

                  </button>

                ))}

              </div>

              {continentError && (

                <p className="explore-notice">

                  {continentError}

                </p>

              )}

            </section>

            {/* Country results */}

            <div className="explore-section-heading">

              <div>

                <h2>Discover Countries</h2>

                <p>

                  Choose your next cultural journey.

                </p>

              </div>

              <button
                type="button"
                className="wv-icon-button"
                aria-label="Refresh countries"
                disabled={loading}
                onClick={() =>
                  setReloadKey(value => value + 1)
                }
              >

                <RefreshCw
                  size={19}
                  className={loading ? "spin" : ""}
                />

              </button>

            </div>

            {loading ? (

              <div className="wv-panel explore-empty">

                <LoaderCircle
                  size={35}
                  className="spin"
                />

                <p>Discovering destinations...</p>

              </div>

            ) : error ? (

              <div className="wv-panel explore-empty">

                <Globe size={40} />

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

            ) : countries.length === 0 ? (

              <div className="wv-panel explore-empty">

                <Search size={40} />

                <h3>No countries found</h3>

                <p>Try another search or continent.</p>

                <button
                  type="button"
                  className="explore-button"
                  onClick={resetFilters}
                >

                  Reset Filters

                </button>

              </div>

            ) : (

              <>

                <p className="explore-result-count">

                  {countries.length} destinations found

                </p>

                <div className="explore-country-grid">

                  {countries.map(country => (

                    <CountryCard
                      key={country.id}
                      country={country}
                    />

                  ))}

                </div>

              </>

            )}

            <div className="explore-bottom">

              <Globe size={25} />

              <p>

                Every culture has a story worth discovering.

              </p>

            </div>

          </main>

          <RightSidebar />

        </div>

      </div>

    </div>
  );
}