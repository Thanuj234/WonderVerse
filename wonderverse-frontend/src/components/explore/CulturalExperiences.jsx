import { useEffect, useState } from "react";

import {
  BookOpen,
  Clock,
  Compass,
  CheckCircle2,
  ChevronDown,
  LoaderCircle,
  Sparkles,
  Award,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

import toast from "react-hot-toast";

import CulturalPassport from "./CulturalPassport";

import {
  getCulturalExperiences,
  completeCulturalExperience,
} from "../../api/culturalApi";

import "../../styles/cultural.css";

const experienceTypes = {

  LOCAL_EYES: {
    label: "Local Eyes",
    icon: BookOpen,
    color: "#38BDF8",
  },

  PARALLEL_DAY: {
    label: "Parallel Day",
    icon: Clock,
    color: "#A78BFA",
  },

  CULTURAL_ACTIVITY: {
    label: "Cultural Activity",
    icon: Compass,
    color: "#FBBF24",
  },
};

function ExperienceCard({
  experience,
  onCompleted,
}) {

  const [open, setOpen] = useState(false);

  const [reflection, setReflection] = useState("");

  const [busy, setBusy] = useState(false);

  const type = experienceTypes[experience.type];

  const Icon = type?.icon || Compass;

  const color = type?.color || "#38BDF8";

  const isActivity =
    experience.type === "CULTURAL_ACTIVITY";

  const lines = (experience.content || "")

    .split("\n")

    .map(line => line.trim())

    .filter(Boolean);

  const handleComplete = async () => {

    if (busy || experience.completed) return;

    if (
      isActivity &&
      reflection.trim().length < 10
    ) {

      toast.error(
        "Write at least 10 characters about your experience."
      );

      return;
    }

    setBusy(true);

    try {

      const updated =
        await completeCulturalExperience(
          experience.id,
          reflection.trim()
        );

      onCompleted(updated);

      toast.success("Experience completed!");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to complete experience."
      );

    } finally {

      setBusy(false);
    }
  };

  return (

    <article
      className="cultural-card"
      style={{
        "--experience-color": color,
      }}
    >

      <button
        type="button"
        className="cultural-card-header"
        onClick={() => setOpen(value => !value)}
        aria-expanded={open}
      >

        <div className="cultural-type-icon">

          <Icon size={25} />

        </div>

        <div className="cultural-card-heading">

          <small>{type?.label}</small>

          <h3>{experience.title}</h3>

          <span>

            <Clock size={13} />

            {experience.durationMinutes} min

          </span>

        </div>

        {experience.completed && (

          <CheckCircle2
            size={23}
            color="#4ADE80"
          />

        )}

        <ChevronDown
          size={20}
          className={
            open
              ? "cultural-chevron open"
              : "cultural-chevron"
          }
        />

      </button>

      <AnimatePresence initial={false}>

        {open && (

          <motion.div
            className="cultural-card-body"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >

            <p className="cultural-description">

              {experience.description}

            </p>

            {/* Local Eyes */}

            {experience.type === "LOCAL_EYES" && (

              <div className="cultural-story">

                <p>{experience.content}</p>

                <small>

                  This is an introductory cultural vignette.
                  Everyday experiences vary between individuals
                  and communities.

                </small>

              </div>

            )}

            {/* Parallel Day */}

            {experience.type === "PARALLEL_DAY" && (

              <>

                <p className="cultural-notice">

                  An illustrative day, not a universal routine.

                </p>

                <div className="cultural-timeline">

                  {lines.map((line, index) => {

                    const [time, ...details] =
                      line.split("|");

                    return (

                      <div
                        key={index}
                        className="cultural-timeline-item"
                      >

                        <div className="cultural-timeline-dot" />

                        <div>

                          <strong>{time.trim()}</strong>

                          <p>

                            {details.join("|").trim()}

                          </p>

                        </div>

                      </div>

                    );
                  })}

                </div>

              </>

            )}

            {/* Cultural Activity */}

            {isActivity && (

              <div className="cultural-instructions">

                <h4>Activity instructions</h4>

                {lines.map((line, index) => (

                  <div
                    className="cultural-instruction"
                    key={index}
                  >

                    <span>{index + 1}</span>

                    <p>

                      {line.replace(/^\d+\.\s*/, "")}

                    </p>

                  </div>

                ))}

              </div>

            )}

            {/* Completion status */}

            {experience.completed ? (

              <div className="cultural-completed">

                <div>

                  <CheckCircle2 size={20} />

                  <strong>Experience completed</strong>

                </div>

                {experience.reflection && (

                  <>

                    <small>Your reflection</small>

                    <p>{experience.reflection}</p>

                  </>

                )}

              </div>

            ) : (

              <div className="cultural-reflection">

                <label
                  htmlFor={`reflection-${experience.id}`}
                >

                  Your reflection

                  {!isActivity && " (optional)"}

                </label>

                <textarea
                  id={`reflection-${experience.id}`}
                  rows={4}
                  maxLength={1000}
                  value={reflection}
                  disabled={busy}
                  placeholder="What did you discover or learn?"
                  onChange={event =>
                    setReflection(event.target.value)
                  }
                />

                <small>

                  {reflection.length}/1000 characters

                </small>

                <button
                  type="button"
                  className="cultural-complete-button"
                  disabled={
                    busy ||
                    (
                      isActivity &&
                      reflection.trim().length < 10
                    )
                  }
                  onClick={handleComplete}
                >

                  {busy ? (

                    <LoaderCircle
                      size={18}
                      className="spin"
                    />

                  ) : (

                    <CheckCircle2 size={18} />

                  )}

                  {busy
                    ? "Saving..."
                    : "Complete Experience"}

                </button>

              </div>

            )}

          </motion.div>

        )}

      </AnimatePresence>

    </article>
  );
}

export default function CulturalExperiences({
  countryCode,
  countryName,
}) {

  const [experiences, setExperiences] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [reloadKey, setReloadKey] = useState(0);

  const [passportRefresh, setPassportRefresh] =
    useState(0);

  useEffect(() => {

    let active = true;

    setLoading(true);

    setError("");

    setExperiences([]);

    getCulturalExperiences(countryCode)

      .then(data => {

        if (active) {
          setExperiences(data);
        }
      })

      .catch(error => {

        if (active) {

          setError(
            error.response?.data?.message ||
            "Unable to load cultural experiences."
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

  const completedCount = experiences.filter(
    experience => experience.completed
  ).length;

  const total = experiences.length;

  const percentage = total

    ? Math.round(completedCount / total * 100)

    : 0;

  const handleCompleted = updated => {

    setExperiences(previous =>

      previous.map(experience =>

        experience.id === updated.id

          ? updated

          : experience
      )
    );

    // Refresh passport eligibility after completion

    setPassportRefresh(value => value + 1);
  };

  if (loading) {

    return (

      <div className="wv-panel cultural-loading">

        <LoaderCircle
          size={30}
          className="spin"
        />

        Loading cultural experiences...

      </div>
    );
  }

  if (error) {

    return (

      <div className="wv-panel cultural-loading">

        <p>{error}</p>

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
    );
  }

  return (

    <section className="cultural-section">

      <div className="cultural-section-heading">

        <h2>Experience {countryName}</h2>

        <p>

          Discover, learn and experience a new perspective.

        </p>

      </div>

      {/* Cultural progress */}

      <div className="wv-panel cultural-progress">

        <div className="cultural-progress-heading">

          <div>

            <h3>Your Cultural Journey</h3>

            <p>

              {completedCount} of {total} experiences completed

            </p>

          </div>

          <strong>{percentage}%</strong>

        </div>

        <div
          className="cultural-progress-track"
          role="progressbar"
          aria-label="Cultural journey progress"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        >

          <motion.div
            className="cultural-progress-fill"
            initial={false}
            animate={{
              width: `${percentage}%`,
            }}
          />

        </div>

      </div>

      {/* Experience cards */}

      {total === 0 && (

        <div className="wv-panel cultural-loading">

          No cultural experiences available yet.

        </div>

      )}

      {experiences.map(experience => (

        <ExperienceCard
          key={experience.id}
          experience={experience}
          onCompleted={handleCompleted}
        />

      ))}

      {/* Journey completion */}

      {total === 3 && completedCount === 3 && (

        <motion.div
          className="cultural-celebration"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >

          <Sparkles size={38} />

          <h3>Cultural Journey Completed!</h3>

          <p>

            You have completed all three experiences
            in {countryName}.

          </p>

          <small>

            Check your Cultural Passport below to
            collect or view your country stamp.

          </small>

          <button
            type="button"
            className="stamp-collect-button"
            style={{
              margin: "18px auto 0",
            }}
            onClick={() =>
              document
                .getElementById("cultural-passport-section")
                ?.scrollIntoView({
                  behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                  ).matches
                    ? "auto"
                    : "smooth",
                })
            }
          >

            <Award size={18} />

            View Passport Stamp

          </button>

        </motion.div>

      )}

      {/* NEW: Complete Cultural Passport */}

      <div id="cultural-passport-section">

        <CulturalPassport
          refreshKey={passportRefresh}
        />

      </div>

    </section>
  );
}