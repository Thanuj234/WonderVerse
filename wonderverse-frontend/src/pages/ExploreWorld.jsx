import WorldCommunity from "../components/dashboard/WorldCommunity";
import PracticeRounds from "../components/PracticeRounds";
import { useEffect, useState } from "react";

import { Link, useSearchParams } from "react-router-dom";

import {
  Globe,
  Compass,
  Heart,
  BookOpen,
  Search,
  LoaderCircle,
  Map,
} from "lucide-react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import RightSidebar from "../components/dashboard/RightSidebar";

import CountryCard from "../components/explore/CountryCard";
import DestinationCard from "../components/explore/DestinationCard";
import CulturalStoryCard from "../components/explore/CulturalStoryCard";

import { getCountries } from "../api/exploreApi";

import {
  getDestinations,
  getCulturalStories,
  getExploreStats,
} from "../api/exploreExpansionApi";

import "../styles/explore.css";
import "../styles/exploreExpansion.css";

const tabs = [
  { value: "countries", label: "Countries", icon: Globe },
  { value: "destinations", label: "Destinations", icon: Compass },
  { value: "stories", label: "Cultural stories", icon: BookOpen },
];

const categories = [
  "ALL",
  "HISTORICAL",
  "NATURE",
  "BEACH",
  "MOUNTAIN",
  "CITY",
  "CULTURAL",
  "HIDDEN_GEM",
  "WILDLIFE",
];

export default function ExploreWorld() {

  const [params, setParams] = useSearchParams();

  const requestedTab = params.get("tab");

  const tab = tabs.some(item => item.value === requestedTab)
    ? requestedTab
    : "countries";

  const countryCode = params.get("countryCode") || "ALL";

  const [countries, setCountries] = useState([]);

  const [destinations, setDestinations] = useState([]);

  const [stories, setStories] = useState([]);

  const [stats, setStats] = useState(null);

  const [keyword, setKeyword] = useState("");

  const [continent, setContinent] = useState("ALL");

  const [category, setCategory] = useState("ALL");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [reload, setReload] = useState(0);

  useEffect(() => {

    let active = true;

    setLoading(true);
    setError("");

    Promise.all([
      getCountries("ALL", ""),
      getDestinations(),
      getCulturalStories(),
      getExploreStats(),
    ])

      .then(([countryData, places, storyData, counts]) => {

        if (!active) return;

        setCountries(countryData);
        setDestinations(places);
        setStories(storyData);
        setStats(counts);
      })

      .catch(error => {

        if (active) {

          setError(
            error.response?.data?.message ||
            "Unable to load Explore World."
          );
        }
      })

      .finally(() => {

        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };

  }, [reload]);

  const continents = [
    ...new Set(countries.map(item => item.continent)),
  ].sort();

  const search = keyword.trim().toLowerCase();

  const matches = (...values) =>
    values.some(value =>
      String(value || "").toLowerCase().includes(search)
    );

  const filteredCountries = countries.filter(item =>

    (continent === "ALL" || item.continent === continent) &&

    matches(
      item.name,
      item.capital,
      item.tagline
    )
  );

  const filteredDestinations = destinations.filter(item =>

    (countryCode === "ALL" || item.countryCode === countryCode) &&

    (category === "ALL" || item.category === category) &&

    matches(
      item.name,
      item.countryName,
      item.location,
      item.description
    )
  );

  const filteredStories = stories.filter(item =>

    (countryCode === "ALL" || item.countryCode === countryCode) &&

    matches(
      item.title,
      item.countryName,
      item.summary
    )
  );

  const changeTab = value => {

    setKeyword("");
    setCategory("ALL");
    setContinent("ALL");

    setParams({ tab: value });
  };

  const changeCountry = value => {

    const next = new URLSearchParams(params);

    next.set("tab", tab);

    if (value === "ALL") {
      next.delete("countryCode");
    } else {
      next.set("countryCode", value);
    }

    setParams(next);
  };

  const handleFavoriteChanged = result => {

    setDestinations(previous =>
      previous.map(item =>
        item.id === result.destinationId
          ? { ...item, favorite: result.favorite }
          : item
      )
    );

    setStats(previous =>
      previous
        ? { ...previous, favorites: result.totalFavorites }
        : previous
    );
  };

  const count =
    tab === "countries"
      ? filteredCountries.length
      : tab === "destinations"
      ? filteredDestinations.length
      : filteredStories.length;

  return (

    <div className="wv-dashboard">

      <Sidebar />

      <div className="wv-main-layout">

        <Topbar />

        <div className="wv-dashboard-content">

          <main className="wv-feed explore-page ex-expanded">

            <section className="explore-hero">

              <Globe
                className="explore-hero-decoration"
                size={240}
              />

              <div className="explore-eyebrow">

                <Globe size={18} />

                EXPLORE WORLD

              </div>

              <h1>Every place has a story.</h1>

              <p>

                Discover extraordinary destinations,
                experience new cultures and create
                your own travel wishlist.

              </p>

              <div className="explore-hero-stats">

                <div>

                  <Globe size={22} />

                  <strong>{stats?.countries ?? "—"}</strong>

                  <span>Countries</span>

                </div>

                <div>

                  <Compass size={22} />

                  <strong>{stats?.destinations ?? "—"}</strong>

                  <span>Destinations</span>

                </div>

                <div>

                  <Map size={22} />

                  <strong>{stats?.continents ?? "—"}</strong>

                  <span>Continents</span>

                </div>

              </div>

              <div className="ex-hero-actions">

                <Link to="/explore/favorites">

                  <Heart size={18} />

                  My favourites ({stats?.favorites ?? "—"})

                </Link>

                <Link to="/passport">

                  <BookOpen size={18} />

                  Life Passport

                </Link>

              </div>

            </section>
            <PracticeRounds mode="explore" />

            <div className="ex-tabs">

              {tabs.map(item => {

                const Icon = item.icon;

                return (

                  <button
                    key={item.value}
                    type="button"
                    className={
                      tab === item.value ? "active" : ""
                    }
                    onClick={() => changeTab(item.value)}
                  >

                    <Icon size={17} />

                    {item.label}

                  </button>

                );
              })}

            </div>

            <section className="wv-panel explore-search-panel">

              <div className="explore-search">

                <Search size={20} />

                <input
                  type="search"
                  value={keyword}
                  onChange={event =>
                    setKeyword(event.target.value)
                  }
                  placeholder={`Search ${tab}...`}
                />

              </div>

              {tab === "countries" ? (

                <div className="explore-filters">

                  {["ALL", ...continents].map(item => (

                    <button
                      key={item}
                      type="button"
                      className={continent === item ? "active" : ""}
                      onClick={() => setContinent(item)}
                    >

                      {item === "ALL" ? "All continents" : item}

                    </button>

                  ))}

                </div>

              ) : (

                <div className="ex-select-filters">

                  <select
                    value={countryCode}
                    onChange={event =>
                      changeCountry(event.target.value)
                    }
                  >

                    <option value="ALL">All countries</option>

                    {countries.map(item => (

                      <option
                        key={item.id}
                        value={item.countryCode}
                      >

                        {item.name}

                      </option>

                    ))}

                  </select>

                  {tab === "destinations" && (

                    <select
                      value={category}
                      onChange={event =>
                        setCategory(event.target.value)
                      }
                    >

                      {categories.map(item => (

                        <option key={item} value={item}>

                          {item === "ALL"
                            ? "All categories"
                            : item.replaceAll("_", " ")}

                        </option>

                      ))}

                    </select>

                  )}

                </div>

              )}

            </section>

            {loading ? (

              <div className="wv-panel explore-empty">

                <LoaderCircle className="spin" size={32} />

                <p>Discovering your world...</p>

              </div>

            ) : error ? (

              <div className="wv-panel explore-empty">

                <h3>{error}</h3>

                <button
                  className="explore-button"
                  onClick={() => setReload(value => value + 1)}
                >

                  Try again

                </button>

              </div>

            ) : (

              <>

                <div className="explore-section-heading">

                  <div>

                    <h2>

                      {tab === "countries"
                        ? "Discover countries"
                        : tab === "destinations"
                        ? "Extraordinary places"
                        : "Stories from around the world"}

                    </h2>

                    <p>{count} results found</p>

                  </div>

                </div>

                {count === 0 && (

                  <div className="wv-panel explore-empty">

                    <Search size={36} />

                    <h3>No results found</h3>

                    <p>Try a different search or filter.</p>

                  </div>

                )}

                {tab === "countries" && (

                  <div className="explore-country-grid">

                    {filteredCountries.map(item => (

                      <CountryCard
                        key={item.id}
                        country={item}
                      />

                    ))}

                  </div>

                )}

                {tab === "destinations" && (

                  <div className="ex-destination-grid">

                    {filteredDestinations.map(item => (

                      <DestinationCard
                        key={item.id}
                        destination={item}
                        onFavoriteChanged={handleFavoriteChanged}
                      />

                    ))}

                  </div>

                )}

                {tab === "stories" && (

                  <div className="ex-story-grid">

                    {filteredStories.map(item => (

                      <CulturalStoryCard
                        key={item.id}
                        story={item}
                      />

                    ))}

                  </div>

                )}

              </>

            )}

          <WorldCommunity world="EXPLORE" />
          </main>

          <RightSidebar />

        </div>

      </div>

    </div>
  );
}