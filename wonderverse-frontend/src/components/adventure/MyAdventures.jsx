import { useState } from "react";

import {
  Compass,
  Clock,
  Trophy,
  Zap,
  CheckCircle2,
  XCircle,
  LoaderCircle,
  BookOpen,
} from "lucide-react";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

import {
  completeAdventure,
  cancelAdventure,
} from "../../api/userAdventureApi";

const tabs = [
  {
    value: "IN_PROGRESS",
    label: "Ongoing",
  },
  {
    value: "COMPLETED",
    label: "Completed",
  },
  {
    value: "CANCELLED",
    label: "Cancelled",
  },
];

export default function MyAdventures({
  adventures,
  onChanged,
}) {

  const [tab, setTab] = useState("IN_PROGRESS");

  const [editingId, setEditingId] = useState(null);

  const [reflection, setReflection] = useState("");

  const [imageUrl, setImageUrl] = useState("");

  const [busyId, setBusyId] = useState(null);

  const [celebration, setCelebration] = useState(null);

  const filtered = adventures.filter(
    item => item.status === tab
  );

  const openCompletion = (id) => {

    setEditingId(id);
    setReflection("");
    setImageUrl("");
  };

  const handleComplete = async (adventure) => {

    if (busyId !== null) return;

    if (reflection.trim().length < 10) {

      toast.error(
        "Please write at least 10 characters."
      );

      return;
    }

    setBusyId(adventure.id);

    try {

      const result = await completeAdventure(
        adventure.id,
        {
          reflection: reflection.trim(),
          imageUrl: imageUrl.trim(),
        }
      );

      setEditingId(null);

      setCelebration(result);

      setTab("COMPLETED");

      toast.success("Adventure completed!");

      await onChanged(result);

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to complete adventure"
      );

    } finally {

      setBusyId(null);
    }
  };

  const handleCancel = async (adventure) => {

    if (busyId !== null) return;

    if (!window.confirm(
      "Are you sure you want to cancel this adventure?"
    )) {

      return;
    }

    setBusyId(adventure.id);

    try {

      const result = await cancelAdventure(
        adventure.id
      );

      setEditingId(null);

      toast.success("Adventure cancelled");

      await onChanged(result);

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to cancel adventure"
      );

    } finally {

      setBusyId(null);
    }
  };

  return (

    <section className="adv-my-journey">

      <div className="adv-results-heading">

        <h2>My Adventures</h2>

        <p>
          Every experience becomes part of your journey.
        </p>

      </div>

      <div className="adv-journey-tabs">

        {tabs.map(item => (

          <button
            type="button"
            key={item.value}
            className={
              tab === item.value ? "active" : ""
            }
            onClick={() => {

              setTab(item.value);
              setEditingId(null);
            }}
          >

            {item.label}

            <span>

              {adventures.filter(
                a => a.status === item.value
              ).length}

            </span>

          </button>

        ))}

      </div>

      {filtered.length === 0 && (

        <div className="wv-panel adv-empty">

          <Compass size={40} />

          <h3>No {tab.toLowerCase().replaceAll("_", " ")} adventures</h3>

          <p>
            Discover new experiences and begin your journey.
          </p>

        </div>

      )}

      {filtered.map(adventure => (

        <article
          className="wv-panel adv-journey-card"
          key={adventure.id}
        >

          <div className="adv-quest-top">

            <div className="adv-quest-icon">

              {adventure.status === "COMPLETED" ? (

                <Trophy size={26} />

              ) : (

                <Compass size={26} />

              )}

            </div>

            <span
              className={`adv-status ${
                adventure.status.toLowerCase()
              }`}
            >

              {adventure.status.replaceAll("_", " ")}

            </span>

          </div>

          <span className="adv-category">

            {adventure.category}

          </span>

          <h2>{adventure.title}</h2>

          <p>{adventure.description}</p>

          <div className="adv-quest-meta">

            <span>

              <Clock size={16} />

              {adventure.durationMinutes} min

            </span>

            <span className="adv-xp">

              <Zap size={16} />

              {adventure.status === "COMPLETED"

                ? `${adventure.xpEarned} XP earned`

                : adventure.status === "CANCELLED"

                ? "0 XP earned"

                : `+${adventure.rewardXp} XP`}

            </span>

          </div>

          {adventure.status === "IN_PROGRESS" && (

            <>

              <div className="adv-instructions">

                <h3>Adventure instructions</h3>

                <ol>

                  {adventure.instructions
                    .split("\n")
                    .filter(Boolean)
                    .map((step, index) => (

                      <li key={index}>{step}</li>

                    ))}

                </ol>

              </div>

              {editingId === adventure.id ? (

                <div className="adv-completion-form">

                  <h3>

                    <BookOpen size={19} />

                    Record your experience

                  </h3>

                  <label>

                    What did you learn or experience?

                  </label>

                  <textarea
                    rows={5}
                    maxLength={2000}
                    value={reflection}
                    onChange={event =>
                      setReflection(event.target.value)
                    }
                    placeholder="Describe your adventure..."
                  />

                  <small>

                    {reflection.length}/2000 characters

                  </small>

                  <label>

                    Experience image URL (optional)

                  </label>

                  <input
                    type="url"
                    maxLength={1000}
                    value={imageUrl}
                    onChange={event =>
                      setImageUrl(event.target.value)
                    }
                    placeholder="https://..."
                  />

                  <button
                    type="button"
                    className="adv-complete-button"
                    disabled={
                      busyId !== null ||
                      reflection.trim().length < 10
                    }
                    onClick={() =>
                      handleComplete(adventure)
                    }
                  >

                    {busyId === adventure.id ? (

                      <LoaderCircle
                        size={19}
                        className="spin"
                      />

                    ) : (

                      <CheckCircle2 size={19} />

                    )}

                    Complete & Earn {adventure.rewardXp} XP

                  </button>

                  <button
                    type="button"
                    className="adv-cancel-button"
                    disabled={busyId !== null}
                    onClick={() => setEditingId(null)}
                  >

                    Back

                  </button>

                </div>

              ) : (

                <div className="adv-journey-actions">

                  <button
                    type="button"
                    className="adv-complete-button"
                    disabled={busyId !== null}
                    onClick={() =>
                      openCompletion(adventure.id)
                    }
                  >

                    <CheckCircle2 size={18} />

                    Complete Adventure

                  </button>

                  <button
                    type="button"
                    className="adv-cancel-button"
                    disabled={busyId !== null}
                    onClick={() =>
                      handleCancel(adventure)
                    }
                  >

                    <XCircle size={17} />

                    Cancel

                  </button>

                </div>

              )}

            </>

          )}

          {adventure.status === "COMPLETED" && (

            <div className="adv-completed-details">

              <h3>My experience</h3>

              <p>{adventure.reflection}</p>

              {adventure.imageUrl && (

                <img
                  src={adventure.imageUrl}
                  alt="Completed adventure"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={event => {
                    event.currentTarget.hidden = true;
                  }}
                />

              )}

              <small>

                Completed on{" "}

                {new Date(
                  adventure.completedAt
                ).toLocaleString()}

              </small>

            </div>

          )}

        </article>

      ))}

      {celebration && (

        <div className="adv-celebration-overlay">

          <motion.div
            className="adv-celebration"
            role="dialog"
            aria-modal="true"
            aria-label="Adventure completed"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >

            <motion.div
              animate={{
                rotate: [-10, 10, -10, 0],
              }}
              transition={{ duration: 0.7 }}
            >

              <Trophy size={75} color="#FBBF24" />

            </motion.div>

            <h1>Adventure Completed!</h1>

            <p>{celebration.title}</p>

            <div className="adv-celebration-xp">

              +{celebration.xpEarned} XP

            </div>

            <p>

              Total experience:{" "}

              {celebration.totalUserXp} XP

            </p>

            <p>

              Your experience has been preserved
              in your adventure history.

            </p>

            <button
              type="button"
              className="adv-complete-button"
              onClick={() => setCelebration(null)}
            >

              Continue Exploring

            </button>

          </motion.div>

        </div>

      )}

    </section>
  );
}