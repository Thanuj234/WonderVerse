import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import { motion } from "framer-motion";

import {
  Orbit,
  BookOpen,
  Compass,
  Zap,
  Camera,
  Flame,
  Map,
  Award,
  Trophy,
  Lock,
  MapPin,
  CalendarDays,
  CheckCircle2,
  Clock,
  RefreshCw,
  LoaderCircle,
  Fingerprint,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import RightSidebar from "../components/dashboard/RightSidebar";

import Avatar from "../components/Avatar";

import { getMyPassport } from "../api/passportApi";

import "../styles/passport.css";

const badgeIcons = {

  compass: Compass,

  zap: Zap,

  camera: Camera,

  flame: Flame,

  map: Map,

  award: Award,

  "book-open": BookOpen,

  trophy: Trophy,
};

const formatDate = (value) => {

  if (!value) return "";

  return new Date(value).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );
};

export default function LifePassport() {

  const navigate = useNavigate();

  const [passport, setPassport] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [reloadKey, setReloadKey] = useState(0);

  const [badgeFilter, setBadgeFilter] =
    useState("ALL");

  useEffect(() => {

    let active = true;

    const loadPassport = async () => {

      setLoading(true);

      setError("");

      try {

        const data = await getMyPassport();

        if (active) {

          setPassport(data);
        }

      } catch (error) {

        if (active) {

          setError(

            error.response?.data?.message ||

            "Unable to load your Life Passport"
          );
        }

      } finally {

        if (active) {

          setLoading(false);
        }
      }
    };

    loadPassport();

    return () => {

      active = false;
    };

  }, [reloadKey]);

  const filteredBadges =
    passport?.badges?.filter(badge => {

      if (badgeFilter === "UNLOCKED") {

        return badge.unlocked;
      }

      if (badgeFilter === "LOCKED") {

        return !badge.unlocked;
      }

      return true;

    }) || [];

  return (

    <div className="wv-dashboard">

      <Sidebar
        selectedWorld=""
        onSelectWorld={() => navigate("/home")}
      />

      <div className="wv-main-layout">

        <Topbar />

        <div className="wv-dashboard-content">

          <main className="wv-feed passport-page">

            <div className="passport-heading">

              <div>

                <span className="passport-eyebrow">

                  <Sparkles size={15} />

                  YOUR PERSONAL UNIVERSE

                </span>

                <h1>Life Passport</h1>

                <p>

                  Every experience leaves a mark.

                </p>

              </div>

              <button
                type="button"
                className="passport-refresh"
                disabled={loading}
                onClick={() =>
                  setReloadKey(previous => previous + 1)
                }
                aria-label="Refresh passport"
              >

                <RefreshCw
                  size={19}
                  className={loading ? "spin" : ""}
                />

              </button>

            </div>

            {loading && (

              <div className="wv-panel passport-empty">

                <LoaderCircle
                  size={35}
                  className="spin"
                />

                <h3>Opening your Life Passport...</h3>

              </div>

            )}

            {!loading && error && (

              <div className="wv-panel passport-empty">

                <BookOpen size={40} />

                <h3>{error}</h3>

                <button
                  type="button"
                  className="primary-button"
                  onClick={() =>
                    setReloadKey(previous => previous + 1)
                  }
                >

                  Try Again

                </button>

              </div>

            )}

            {!loading && !error && passport && (

              <>

                {/* Digital passport card */}

                <motion.section
                  className="passport-card"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                >

                  <div className="passport-decoration">

                    <Orbit size={230} />

                  </div>

                  <div className="passport-card-top">

                    <div className="passport-brand">

                      <BookOpen size={30} />

                      <div>

                        <small>WONDERVERSE</small>

                        <h2>Life Passport</h2>

                      </div>

                    </div>

                    <Fingerprint size={38} />

                  </div>

                  <div className="passport-divider" />

                  <div className="passport-identity">

                    <Avatar
                      name={passport.fullName}
                      image={passport.profileImageUrl}
                      size={80}
                    />

                    <div>

                      <h2>{passport.fullName}</h2>

                      <p>@{passport.username}</p>

                      <span className="passport-title">

                        <Award size={16} />

                        Level {passport.level}

                        {" · "}

                        {passport.explorerTitle}

                      </span>

                    </div>

                  </div>

                  <div className="passport-details">

                    <span>

                      <MapPin size={15} />

                      {passport.country || "Earth"}

                    </span>

                    <span>

                      <CalendarDays size={15} />

                      Joined {formatDate(passport.memberSince)}

                    </span>

                  </div>

                  <div className="passport-progress">

                    <div className="passport-progress-heading">

                      <span>

                        Journey to Level {passport.level + 1}

                      </span>

                      <strong>

                        {passport.totalXp} / {passport.nextLevelXp} XP

                      </strong>

                    </div>

                    <div
                      className="passport-progress-track"
                      role="progressbar"
                      aria-valuenow={passport.levelProgress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label="Level progress"
                    >

                      <motion.div
                        className="passport-progress-fill"
                        initial={{ width: 0 }}
                        animate={{
                          width: `${passport.levelProgress}%`,
                        }}
                        transition={{ duration: 0.8 }}
                      />

                    </div>

                    <small>

                      {passport.xpToNextLevel} XP until your next level

                    </small>

                  </div>

                  <div className="passport-divider" />

                  <div className="passport-stats">

                    <div>

                      <Zap size={23} color="#FBBF24" />

                      <strong>{passport.totalXp}</strong>

                      <span>Total XP</span>

                    </div>

                    <div>

                      <Compass size={23} color="#4ADE80" />

                      <strong>

                        {passport.completedAdventures}

                      </strong>

                      <span>Experiences</span>

                    </div>

                    <div>

                      <Award size={23} color="#A78BFA" />

                      <strong>

                        {passport.unlockedBadges}

                      </strong>

                      <span>Badges</span>

                    </div>

                  </div>

                  <div className="passport-card-footer">

                    <span>

                      DISCOVER · EXPERIENCE · CONNECT

                    </span>

                    <Orbit size={20} />

                  </div>

                </motion.section>

                {/* Adventure statistics */}

                <div className="passport-summary-grid">

                  <div className="wv-panel passport-summary">

                    <Clock color="#FBBF24" />

                    <strong>

                      {passport.ongoingAdventures}

                    </strong>

                    <span>Ongoing</span>

                  </div>

                  <div className="wv-panel passport-summary">

                    <CheckCircle2 color="#4ADE80" />

                    <strong>

                      {passport.completedAdventures}

                    </strong>

                    <span>Completed</span>

                  </div>

                  <div className="wv-panel passport-summary">

                    <Compass color="#94A3B8" />

                    <strong>

                      {passport.cancelledAdventures}

                    </strong>

                    <span>Cancelled</span>

                  </div>

                </div>

                {/* Achievement collection */}

                <section className="wv-panel passport-section">

                  <div className="passport-section-heading">

                    <div>

                      <h2>

                        <Trophy
                          size={23}
                          color="#FBBF24"
                        />

                        Achievements

                      </h2>

                      <p>

                        Celebrate every milestone.

                      </p>

                    </div>

                    <span className="passport-badge-count">

                      {passport.unlockedBadges}

                      {" / "}

                      {passport.totalBadges}

                    </span>

                  </div>

                  <div className="passport-filters">

                    {[
                      ["ALL", "All"],
                      ["UNLOCKED", "Unlocked"],
                      ["LOCKED", "Locked"],
                    ].map(([value, label]) => (

                      <button
                        type="button"
                        key={value}
                        className={
                          badgeFilter === value
                            ? "active"
                            : ""
                        }
                        onClick={() =>
                          setBadgeFilter(value)
                        }
                      >

                        {label}

                      </button>

                    ))}

                  </div>

                  {filteredBadges.length === 0 && (

                    <p className="passport-no-badges">

                      No achievements in this category yet.

                    </p>

                  )}

                  <div className="passport-badge-grid">

                    {filteredBadges.map((badge, index) => {

                      const Icon =
                        badgeIcons[badge.icon] || Award;

                      return (

                        <motion.article
                          key={badge.type}
                          className={`passport-badge ${
                            badge.unlocked
                              ? "unlocked"
                              : "locked"
                          }`}
                          style={{
                            "--badge-color": badge.color,
                          }}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            delay: index * 0.04,
                          }}
                        >

                          <div className="passport-badge-icon">

                            {badge.unlocked ? (

                              <Icon size={30} />

                            ) : (

                              <Lock size={26} />

                            )}

                          </div>

                          <h3>{badge.title}</h3>

                          <p>{badge.description}</p>

                          {badge.unlocked ? (

                            <span className="passport-unlocked">

                              <CheckCircle2 size={13} />

                              Unlocked

                            </span>

                          ) : (

                            <span className="passport-locked">

                              Locked

                            </span>

                          )}

                          {badge.unlockedAt && (

                            <small>

                              {formatDate(badge.unlockedAt)}

                            </small>

                          )}

                        </motion.article>

                      );
                    })}

                  </div>

                </section>

                {/* Experience timeline */}

                <section className="wv-panel passport-section">

                  <div className="passport-section-heading">

                    <div>

                      <h2>

                        <BookOpen
                          size={23}
                          color="#2DD4BF"
                        />

                        Experience Timeline

                      </h2>

                      <p>

                        A collection of your meaningful moments.

                      </p>

                    </div>

                  </div>

                  {passport.timeline.length === 0 ? (

                    <div className="passport-empty">

                      <Compass size={45} />

                      <h3>Your journey is waiting</h3>

                      <p>

                        Complete an adventure to create
                        your first memory.

                      </p>

                      <button
                        type="button"
                        className="primary-button"
                        onClick={() =>
                          navigate("/adventure")
                        }
                      >

                        Discover Adventures

                        <ArrowRight size={17} />

                      </button>

                    </div>

                  ) : (

                    <div className="passport-timeline">

                      {passport.timeline.map(item => (

                        <article
                          key={item.id}
                          className="passport-timeline-item"
                        >

                          <div className="passport-timeline-dot">

                            <Compass size={19} />

                          </div>

                          <div className="passport-timeline-content">

                            <div className="passport-timeline-top">

                              <span>

                                ADVENTURE WORLD

                              </span>

                              <strong>

                                +{item.xpEarned} XP

                              </strong>

                            </div>

                            <h3>{item.title}</h3>

                            <small>

                              {formatDate(item.completedAt)}

                              {" · "}

                              {item.durationMinutes} min

                            </small>

                            <p>{item.reflection}</p>

                            {item.imageUrl && (

                              <img
                                src={item.imageUrl}
                                alt="Adventure memory"
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                onError={event => {
                                  event.currentTarget.hidden = true;
                                }}
                              />

                            )}

                          </div>

                        </article>

                      ))}

                    </div>

                  )}

                </section>

                <div className="passport-bottom">

                  <Orbit size={24} />

                  <p>

                    The world is bigger than your feed.

                  </p>

                </div>

              </>

            )}

          </main>

          <RightSidebar />

        </div>

      </div>

    </div>
  );
}