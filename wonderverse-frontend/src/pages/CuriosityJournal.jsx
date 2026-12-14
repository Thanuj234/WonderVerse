import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  BookOpen,
  Bookmark,
  Brain,
  PenLine,
  Lock,
  Search,
  ArrowLeft,
  ArrowRight,
  Trash2,
  Pencil,
  Save,
  X,
  LoaderCircle,
  RefreshCw,
  CalendarDays,
} from "lucide-react";

import toast from "react-hot-toast";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import RightSidebar from "../components/dashboard/RightSidebar";

import {
  getMyJournal,
  updateJournalEntry,
  deleteJournalEntry,
} from "../api/journalApi";

import { topicCategories } from "./CuriosityWorld";

import "../styles/journal.css";

export default function CuriosityJournal() {

  const [entries, setEntries] = useState([]);

  const [keyword, setKeyword] = useState("");

  const [category, setCategory] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [reloadKey, setReloadKey] = useState(0);

  const [editingId, setEditingId] = useState(null);

  const [reflection, setReflection] = useState("");

  const [busy, setBusy] = useState(false);

  useEffect(() => {

    let active = true;

    setLoading(true);
    setError("");

    getMyJournal()

      .then(data => {

        if (active) {
          setEntries(data);
        }
      })

      .catch(error => {

        if (active) {

          setError(
            error.response?.data?.message ||
            "Unable to load your journal."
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

  }, [reloadKey]);

  const filteredEntries = entries.filter(entry => {

    const searchText = `
      ${entry.title}
      ${entry.summary || ""}
      ${entry.reflection || ""}
    `.toLowerCase();

    return (

      (!category || entry.category === category) &&

      searchText.includes(
        keyword.trim().toLowerCase()
      )
    );
  });

  const reflectionCount = entries.filter(
    entry => entry.reflection?.trim()
  ).length;

  const categoryCount = new Set(
    entries.map(entry => entry.category)
  ).size;

  const startEditing = entry => {

    setEditingId(entry.id);

    setReflection(entry.reflection || "");
  };

  const cancelEditing = () => {

    setEditingId(null);

    setReflection("");
  };

  const handleUpdate = async entryId => {

    if (busy) return;

    setBusy(true);

    try {

      const updated = await updateJournalEntry(
        entryId,
        reflection.trim()
      );

      setEntries(previous => [

        updated,

        ...previous.filter(
          entry => entry.id !== entryId
        ),

      ]);

      cancelEditing();

      toast.success("Reflection updated!");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to update reflection."
      );

    } finally {

      setBusy(false);
    }
  };

  const handleDelete = async entryId => {

    if (busy) return;

    const confirmed = window.confirm(
      "Remove this discovery from your journal?"
    );

    if (!confirmed) return;

    setBusy(true);

    try {

      await deleteJournalEntry(entryId);

      setEntries(previous =>
        previous.filter(
          entry => entry.id !== entryId
        )
      );

      if (editingId === entryId) {
        cancelEditing();
      }

      toast.success("Discovery removed.");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to remove discovery."
      );

    } finally {

      setBusy(false);
    }
  };

  const formatDate = value => {

    if (!value) return "";

    return new Date(value).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  };

  return (

    <div className="wv-dashboard">

      <Sidebar selectedWorld="CURIOSITY" />

      <div className="wv-main-layout">

        <Topbar />

        <div className="wv-dashboard-content">

          <main className="wv-feed journal-page">

            <Link
              to="/curiosity"
              className="journal-back"
            >

              <ArrowLeft size={17} />

              Back to Curiosity World

            </Link>

            {/* Hero section */}

            <section className="journal-hero">

              <div>

                <span className="journal-eyebrow">

                  PRESERVE YOUR DISCOVERIES

                </span>

                <h1>My Curiosity Journal</h1>

                <p>

                  A personal collection of everything
                  you have discovered, learned and
                  wondered about.

                </p>

                <span className="journal-private">

                  <Lock size={14} />

                  Your journal is private

                </span>

              </div>

              <BookOpen
                className="journal-hero-icon"
                size={90}
                strokeWidth={1.2}
              />

            </section>

            {/* Statistics */}

            {!loading && !error && (

              <div className="journal-stats">

                <div>

                  <Bookmark size={23} />

                  <strong>{entries.length}</strong>

                  <span>Saved Discoveries</span>

                </div>

                <div>

                  <PenLine size={23} />

                  <strong>{reflectionCount}</strong>

                  <span>Reflections</span>

                </div>

                <div>

                  <Brain size={23} />

                  <strong>{categoryCount}</strong>

                  <span>Categories Explored</span>

                </div>

              </div>

            )}

            {/* Search and filters */}

            <section className="wv-panel">

              <div className="journal-section-heading">

                <h2>Your Discoveries</h2>

                <button
                  className="journal-secondary"
                  disabled={loading || busy}
                  onClick={() => {

                    cancelEditing();

                    setReloadKey(value => value + 1);
                  }}
                >

                  <RefreshCw size={15} />

                  Refresh

                </button>

              </div>

              <div className="journal-search">

                <Search size={19} />

                <input
                  type="search"
                  aria-label="Search journal"
                  placeholder="Search your discoveries..."
                  value={keyword}
                  onChange={event =>
                    setKeyword(event.target.value)
                  }
                />

              </div>

              <div className="journal-filters">

                <button
                  className={!category ? "active" : ""}
                  onClick={() => setCategory("")}
                >

                  All Topics

                </button>

                {Object.entries(topicCategories)
                  .map(([value, item]) => (

                    <button
                      key={value}
                      className={
                        category === value
                          ? "active"
                          : ""
                      }
                      onClick={() =>
                        setCategory(value)
                      }
                    >

                      {item.name}

                    </button>

                  ))}

              </div>

            </section>

            {/* Journal entries */}

            {loading ? (

              <div className="wv-panel journal-state">

                <LoaderCircle
                  size={30}
                  className="spin"
                />

                Loading your discoveries...

              </div>

            ) : error ? (

              <div className="wv-panel journal-state">

                <p>{error}</p>

                <button
                  className="journal-primary"
                  onClick={() =>
                    setReloadKey(value => value + 1)
                  }
                >

                  Try Again

                </button>

              </div>

            ) : filteredEntries.length === 0 ? (

              <div className="wv-panel journal-state">

                <BookOpen size={48} />

                <h3>

                  {entries.length === 0
                    ? "Your journal is waiting"
                    : "No matching discoveries"}

                </h3>

                <p>

                  {entries.length === 0
                    ? "Explore a knowledge topic and save your first discovery."
                    : "Try another search or category."}

                </p>

                {entries.length === 0 ? (

                  <Link
                    to="/curiosity"
                    className="journal-primary"
                  >

                    Explore Curiosity World

                    <ArrowRight size={17} />

                  </Link>

                ) : (

                  <button
                    className="journal-secondary"
                    onClick={() => {

                      setKeyword("");

                      setCategory("");
                    }}
                  >

                    Clear Filters

                  </button>

                )}

              </div>

            ) : (

              filteredEntries.map(entry => {

                const details =
                  topicCategories[entry.category];

                const Icon = details?.icon || Brain;

                const editing = editingId === entry.id;

                return (

                  <article
                    key={entry.id}
                    className="wv-panel journal-entry"
                  >

                    <div className="journal-entry-header">

                      <div
                        className="journal-entry-icon"
                        style={{
                          color: details?.color || "#A78BFA",
                        }}
                      >

                        <Icon size={30} />

                      </div>

                      <div className="journal-entry-title">

                        <span className="journal-eyebrow">

                          {details?.name || entry.category}

                        </span>

                        <h3>{entry.title}</h3>

                        <small>

                          <CalendarDays size={13} />

                          Saved {formatDate(entry.createdAt)}

                        </small>

                      </div>

                      <Bookmark
                        size={21}
                        color="#FBBF24"
                        fill="#FBBF2420"
                      />

                    </div>

                    <p className="journal-topic-summary">

                      {entry.summary}

                    </p>

                    <div className="journal-reflection">

                      <div className="journal-form-heading">

                        <strong>

                          <PenLine size={15} />

                          My Reflection

                        </strong>

                        {!editing && (

                          <button
                            className="journal-icon-button"
                            aria-label="Edit reflection"
                            disabled={busy}
                            onClick={() =>
                              startEditing(entry)
                            }
                          >

                            <Pencil size={16} />

                          </button>

                        )}

                      </div>

                      {editing ? (

                        <div className="journal-reflection-form">

                          <textarea
                            rows={5}
                            maxLength={2000}
                            disabled={busy}
                            value={reflection}
                            placeholder="What did you learn?"
                            onChange={event =>
                              setReflection(event.target.value)
                            }
                          />

                          <small className="journal-character-count">

                            {reflection.length}/2000

                          </small>

                          <div className="journal-actions">

                            <button
                              className="journal-primary"
                              disabled={busy}
                              onClick={() =>
                                handleUpdate(entry.id)
                              }
                            >

                              <Save size={15} />

                              {busy ? "Saving..." : "Save"}

                            </button>

                            <button
                              className="journal-secondary"
                              disabled={busy}
                              onClick={cancelEditing}
                            >

                              <X size={15} />

                              Cancel

                            </button>

                          </div>

                        </div>

                      ) : (

                        <p>

                          {entry.reflection ||
                            "No reflection yet. Add your thoughts about this discovery."}

                        </p>

                      )}

                    </div>

                    <div className="journal-entry-footer">

                      <Link
                        to={`/curiosity/${entry.slug}`}
                        className="journal-read-link"
                      >

                        Read Discovery

                        <ArrowRight size={15} />

                      </Link>

                      <button
                        className="journal-delete"
                        disabled={busy}
                        onClick={() =>
                          handleDelete(entry.id)
                        }
                      >

                        <Trash2 size={16} />

                        Remove

                      </button>

                    </div>

                  </article>
                );
              })

            )}

          </main>

          <RightSidebar />

        </div>

      </div>

    </div>
  );
}