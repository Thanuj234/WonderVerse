import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { motion } from "framer-motion";

import {
  Award,
  Lock,
  CheckCircle2,
  LoaderCircle,
  Sparkles,
  BookOpen,
  Globe,
} from "lucide-react";

import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";

import {
  getCulturalPassport,
  collectCountryStamp,
} from "../../api/stampApi";

import "../../styles/passport-stamps.css";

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

export default function CulturalPassport({
  refreshKey = 0,
}) {

  const { refreshUser } = useAuth();

  const [stamps, setStamps] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [busyCode, setBusyCode] = useState(null);

  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {

    let active = true;

    setLoading(true);

    setError("");

    getCulturalPassport()

      .then(data => {

        if (active) {
          setStamps(data);
        }
      })

      .catch(error => {

        if (active) {

          setError(
            error.response?.data?.message ||
            "Unable to load cultural passport."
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

  }, [refreshKey, reloadKey]);

  const collectedCount = stamps.filter(
    stamp => stamp.collected
  ).length;

  const totalXp = stamps.reduce(
    (total, stamp) =>
      total + (stamp.collected ? stamp.xpReward : 0),
    0
  );

  const progress = stamps.length
    ? Math.round(collectedCount / stamps.length * 100)
    : 0;

  const handleCollect = async (stamp) => {

    if (busyCode || !stamp.eligible) return;

    setBusyCode(stamp.countryCode);

    try {

      const updated = await collectCountryStamp(
        stamp.countryCode
      );

      setStamps(previous =>
        previous.map(item =>
          item.countryCode === updated.countryCode
            ? updated
            : item
        )
      );

      toast.success(
        `${updated.countryName} stamp collected!`
      );

      try {

        await refreshUser();

      } catch {

        toast.error(
          "Stamp saved. Refresh the page to update your XP."
        );
      }

      setReloadKey(value => value + 1);

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to collect stamp."
      );

    } finally {

      setBusyCode(null);
    }
  };

  if (loading) {

    return (

      <div className="wv-panel stamp-loading">

        <LoaderCircle
          size={28}
          className="spin"
        />

        Loading your cultural passport...

      </div>
    );
  }

  if (error) {

    return (

      <div className="wv-panel stamp-loading">

        <p>{error}</p>

        <button
          type="button"
          className="stamp-collect-button"
          onClick={() =>
            setReloadKey(value => value + 1)
          }
        >
          Try Again
        </button>

      </div>
    );
  }

  return (

    <section className="cultural-passport">

      {/* Passport heading */}

      <div className="stamp-passport-hero">

        <div className="stamp-hero-icon">

          <BookOpen size={32} />

        </div>

        <span className="stamp-eyebrow">

          YOUR VIRTUAL TRAVEL JOURNAL

        </span>

        <h2>Cultural Passport</h2>

        <p>

          Collect memories, not just destinations.

        </p>

      </div>

      {/* Passport statistics */}

      <div className="stamp-stats-grid">

        <div className="stamp-stat">

          <Globe size={20} />

          <strong>{stamps.length}</strong>

          <small>Destinations</small>

        </div>

        <div className="stamp-stat">

          <Award size={20} />

          <strong>

            {collectedCount}/{stamps.length}

          </strong>

          <small>Collected</small>

        </div>

        <div className="stamp-stat">

          <Sparkles size={20} />

          <strong>+{totalXp}</strong>

          <small>Cultural XP</small>

        </div>

      </div>

      {/* Overall passport progress */}

      <div className="wv-panel stamp-progress">

        <div className="stamp-progress-heading">

          <strong>Passport Progress</strong>

          <span>{progress}%</span>

        </div>

        <div
          className="stamp-progress-track"
          role="progressbar"
          aria-label="Passport progress"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >

          <motion.div
            initial={false}
            animate={{ width: `${progress}%` }}
            className="stamp-progress-fill"
          />

        </div>

      </div>

      {/* Country stamp collection */}

      <div className="stamp-collection-grid">

        {stamps.map(stamp => (

          <motion.article
            key={stamp.countryCode}
            className={`stamp-card ${
              stamp.collected
                ? "collected"
                : stamp.eligible
                ? "eligible"
                : "locked"
            }`}
            whileHover={{ y: -3 }}
          >

            <div className="stamp-circle">

              <small>WONDERVERSE</small>

              <div className="stamp-flag">

                {stamp.collected || stamp.eligible

                  ? flags[stamp.countryCode] || "🌍"

                  : <Lock size={32} />

                }

              </div>

              <span>

                {stamp.countryCode} · {

                  stamp.collected
                    ? "EXPLORED"
                    : stamp.eligible
                    ? "READY"
                    : "LOCKED"

                }

              </span>

            </div>

            <h3>{stamp.countryName}</h3>

            <p>

              {stamp.completedExperiences}/
              {stamp.totalExperiences} experiences

            </p>

            {stamp.collected ? (

              <>

                <div className="stamp-collected-label">

                  <CheckCircle2 size={16} />

                  Collected

                </div>

                <span className="stamp-xp">

                  +{stamp.xpReward} XP

                </span>

                {stamp.collectedAt && (

                  <small className="stamp-date">

                    {new Date(
                      stamp.collectedAt
                    ).toLocaleDateString()}

                  </small>

                )}

              </>

            ) : stamp.eligible ? (

              <button
                type="button"
                className="stamp-collect-button"
                disabled={busyCode !== null}
                onClick={() => handleCollect(stamp)}
              >

                {busyCode === stamp.countryCode ? (

                  <LoaderCircle
                    size={16}
                    className="spin"
                  />

                ) : (

                  <Award size={16} />

                )}

                {busyCode === stamp.countryCode
                  ? "Collecting..."
                  : "Collect Stamp"}

              </button>

            ) : (

              <Link
                to={`/explore/${stamp.countryCode}`}
                className="stamp-explore-link"
              >

                Explore Country

              </Link>

            )}

          </motion.article>

        ))}

      </div>

      {stamps.length > 0 &&
        collectedCount === stamps.length && (

        <div className="stamp-master-celebration">

          <Award size={45} />

          <h3>World Explorer!</h3>

          <p>

            You have collected every available
            cultural passport stamp.

          </p>

          <strong>+{totalXp} Cultural XP earned</strong>

        </div>

      )}

    </section>
  );
}