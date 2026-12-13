import { useEffect, useState } from "react";

import { Heart } from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import toast from "react-hot-toast";

import {
  getReactions,
  addReaction,
  removeReaction,
} from "../../api/reactionApi";

import "../../styles/reactions.css";

const reactions = [

  {
    type: "LOVE_THIS",
    emoji: "❤️",
    label: "Love this",
  },

  {
    type: "MIND_BLOWN",
    emoji: "🤯",
    label: "Mind blown",
  },

  {
    type: "WANT_TO_EXPLORE",
    emoji: "🌍",
    label: "Want to explore",
  },

  {
    type: "INSPIRE_ME",
    emoji: "✨",
    label: "Inspire me",
  },

  {
    type: "ILL_TRY_THIS",
    emoji: "🚀",
    label: "I'll try this",
  },

  {
    type: "LEARNED_SOMETHING",
    emoji: "💡",
    label: "Learned something",
  },
];

export default function ReactionBar({ postId }) {

  const [summary, setSummary] = useState(null);

  const [open, setOpen] = useState(false);

  const [busy, setBusy] = useState(false);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [reloadKey, setReloadKey] = useState(0);

  // Retrieve reaction counts

  useEffect(() => {

    let active = true;

    const loadReactions = async () => {

      setLoading(true);
      setError("");

      try {

        const data = await getReactions(postId);

        if (active) {
          setSummary(data);
        }

      } catch {

        if (active) {

          setError("Unable to load reactions.");

        }

      } finally {

        if (active) {
          setLoading(false);
        }
      }
    };

    loadReactions();

    return () => {
      active = false;
    };

  }, [postId, reloadKey]);

  // Add, change or remove a reaction

  const handleReaction = async (type) => {

    if (busy || loading || !summary) return;

    setBusy(true);

    try {

      let updated;

      if (summary.myReaction === type) {

        updated = await removeReaction(postId);

      } else {

        updated = await addReaction(
          postId,
          type
        );
      }

      setSummary(updated);

      setOpen(false);

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to update reaction."
      );

    } finally {

      setBusy(false);
    }
  };

  const selectedReaction = reactions.find(
    (item) => item.type === summary?.myReaction
  );

  const activeReactions = reactions.filter(
    (item) =>
      (summary?.reactionCounts?.[item.type] || 0) > 0
  );

  if (loading) {

    return (

      <div className="wv-reaction-status">

        Loading reactions...

      </div>

    );
  }

  if (error) {

    return (

      <div className="wv-reaction-status">

        <span>{error}</span>

        <button
          type="button"
          className="wv-secondary-button"
          onClick={() =>
            setReloadKey((previous) => previous + 1)
          }
        >

          Retry

        </button>

      </div>

    );
  }

  return (

    <div className="wv-reaction-bar">

      {/* Reaction counts */}

      {summary?.totalReactions > 0 && (

        <div className="wv-reaction-summary">

          <div className="wv-reaction-counts">

            {activeReactions.map((reaction) => (

              <span
                key={reaction.type}
                className="wv-reaction-count"
                title={reaction.label}
              >

                {reaction.emoji}

                {
                  summary.reactionCounts[
                    reaction.type
                  ]
                }

              </span>

            ))}

          </div>

          <small>

            {summary.totalReactions}

            {" "}

            {summary.totalReactions === 1
              ? "reaction"
              : "reactions"}

          </small>

        </div>

      )}

      {/* Reaction selection popup */}

      <div className="wv-reaction-wrapper">

        <AnimatePresence>

          {open && (

            <motion.div
              className="wv-reaction-picker"
              initial={{
                opacity: 0,
                y: 8,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 8,
                scale: 0.95,
              }}
              transition={{
                duration: 0.18,
              }}
            >

              {reactions.map((reaction) => (

                <button
                  key={reaction.type}
                  type="button"
                  disabled={busy}
                  className={`wv-reaction-option ${
                    summary?.myReaction === reaction.type
                      ? "selected"
                      : ""
                  }`}
                  aria-pressed={
                    summary?.myReaction === reaction.type
                  }
                  onClick={() =>
                    handleReaction(reaction.type)
                  }
                >

                  <span className="wv-reaction-emoji">

                    {reaction.emoji}

                  </span>

                  <small>

                    {reaction.label}

                  </small>

                </button>

              ))}

            </motion.div>

          )}

        </AnimatePresence>

        {/* Main reaction button */}

        <button
          type="button"
          disabled={busy}
          aria-expanded={open}
          className={`wv-react-button ${
            selectedReaction ? "reacted" : ""
          }`}
          onClick={() => setOpen(!open)}
        >

          {selectedReaction ? (

            <>

              <span>

                {selectedReaction.emoji}

              </span>

              {selectedReaction.label}

            </>

          ) : (

            <>

              <Heart size={20} />

              React

            </>

          )}

        </button>

        {selectedReaction && (

          <button
            type="button"
            className="wv-remove-reaction"
            disabled={busy}
            onClick={() =>
              handleReaction(selectedReaction.type)
            }
          >

            Remove

          </button>

        )}

      </div>

    </div>

  );
}