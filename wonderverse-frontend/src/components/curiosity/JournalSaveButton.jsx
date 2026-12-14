import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  Bookmark,
  BookmarkCheck,
  LoaderCircle,
  BookOpen,
  X,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  saveDiscovery,
  getJournalStatus,
} from "../../api/journalApi";

import "../../styles/journal.css";

export default function JournalSaveButton({ topic }) {

  const [saved, setSaved] = useState(false);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [statusError, setStatusError] = useState(false);

  const [reloadKey, setReloadKey] = useState(0);

  const [showForm, setShowForm] = useState(false);

  const [reflection, setReflection] = useState("");

  useEffect(() => {

    let active = true;

    setSaved(false);
    setLoading(true);
    setStatusError(false);
    setShowForm(false);
    setReflection("");

    getJournalStatus(topic.id)

      .then(data => {

        if (active) {
          setSaved(data.saved);
        }
      })

      .catch(() => {

        if (active) {
          setStatusError(true);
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

  }, [topic.id, reloadKey]);

  const handleSave = async () => {

    if (saving) return;

    setSaving(true);

    try {

      await saveDiscovery(
        topic.id,
        reflection.trim()
      );

      setSaved(true);
      setShowForm(false);
      setReflection("");

      toast.success("Discovery saved to your journal!");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to save discovery."
      );

    } finally {

      setSaving(false);
    }
  };

  return (

    <section className="wv-panel journal-save-panel">

      <div className="journal-save-heading">

        <BookOpen size={27} />

        <div>

          <h2>Preserve This Discovery</h2>

          <p>
            Save what you learned in your private
            Curiosity Journal.
          </p>

        </div>

      </div>

      {loading ? (

        <div className="journal-state">

          <LoaderCircle className="spin" />

          Checking journal...

        </div>

      ) : statusError ? (

        <div className="journal-state">

          <p>Unable to check saved status.</p>

          <button
            className="journal-secondary"
            onClick={() =>
              setReloadKey(value => value + 1)
            }
          >
            Retry
          </button>

        </div>

      ) : saved ? (

        <div className="journal-saved-message">

          <BookmarkCheck size={22} />

          <span>Saved in your Curiosity Journal</span>

          <Link
            to="/curiosity/journal"
            className="journal-secondary"
          >
            View Journal
          </Link>

        </div>

      ) : (

        <>

          {!showForm ? (

            <button
              className="journal-primary"
              onClick={() => setShowForm(true)}
            >

              <Bookmark size={18} />

              Save Discovery

            </button>

          ) : (

            <div className="journal-reflection-form">

              <div className="journal-form-heading">

                <strong>What did you learn?</strong>

                <button
                  className="journal-icon-button"
                  aria-label="Close reflection form"
                  disabled={saving}
                  onClick={() => setShowForm(false)}
                >

                  <X size={18} />

                </button>

              </div>

              <textarea
                value={reflection}
                maxLength={2000}
                rows={5}
                disabled={saving}
                placeholder="Write your thoughts here... (optional)"
                onChange={event =>
                  setReflection(event.target.value)
                }
              />

              <small className="journal-character-count">

                {reflection.length}/2000

              </small>

              <button
                className="journal-primary"
                disabled={saving}
                onClick={handleSave}
              >

                {saving ? (

                  <LoaderCircle
                    size={17}
                    className="spin"
                  />

                ) : (

                  <Bookmark size={17} />

                )}

                {saving ? "Saving..." : "Save to Journal"}

              </button>

            </div>

          )}

        </>

      )}

    </section>
  );
}