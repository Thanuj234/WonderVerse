import WorldCommunity from "../components/dashboard/WorldCommunity";
import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { motion } from "framer-motion";

import toast from "react-hot-toast";
import ImageUploader from "../components/ImageUploader";
import {
  Palette,
  PenLine,
  Camera,
  Music,
  PenTool,
  Scissors,
  Sparkles,
  Lightbulb,
  Trophy,
  BookOpen,
  Image,
  Share2,
  Plus,
  Clock,
  Zap,
  CheckCircle2,
  LoaderCircle,
  Pencil,
  Trash2,
  Globe,
  Lock,
  X,
  Search,
  History,
} from "lucide-react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import RightSidebar from "../components/dashboard/RightSidebar";

import { useAuth } from "../context/AuthContext";

import {
  getCreativePrompts,
  completeCreativeChallenge,
  getCreativeHistory,
  getMyCreations,
  saveCreation,
  deleteCreation,
  publishCreation,
  unpublishCreation,
  getCreativeGallery,
  shareCreation,
  getCreativeJournal,
  saveCreativeJournal,
  deleteCreativeJournal,
} from "../api/creativeApi";

import "../styles/creative.css";

const categories = {

  ART: {
    label: "Art",
    icon: Palette,
    color: "#F472B6",
  },

  WRITING: {
    label: "Writing",
    icon: PenLine,
    color: "#A78BFA",
  },

  PHOTOGRAPHY: {
    label: "Photography",
    icon: Camera,
    color: "#38BDF8",
  },

  MUSIC: {
    label: "Music",
    icon: Music,
    color: "#FBBF24",
  },

  DESIGN: {
    label: "Design",
    icon: PenTool,
    color: "#2DD4BF",
  },

  DIY: {
    label: "DIY",
    icon: Scissors,
    color: "#4ADE80",
  },
};

const tabs = [

  {
    value: "PROMPTS",
    label: "Creative Prompts",
    icon: Lightbulb,
  },

  {
    value: "CHALLENGES",
    label: "Challenges",
    icon: Trophy,
  },

  {
    value: "CREATIONS",
    label: "My Creations",
    icon: Palette,
  },

  {
    value: "GALLERY",
    label: "Creative Gallery",
    icon: Image,
  },

  {
    value: "JOURNAL",
    label: "Creative Journal",
    icon: BookOpen,
  },

  {
    value: "SHARE",
    label: "Share Creations",
    icon: Share2,
  },
];

const emptyCreation = {
  title: "",
  category: "ART",
  description: "",
  imageUrl: "",
};

const emptyJournal = {
  title: "",
  content: "",
};

function EmptyState({ icon: Icon, title, description }) {

  return (

    <div className="wv-panel creative-empty">

      <Icon size={42} strokeWidth={1.4} />

      <h3>{title}</h3>

      <p>{description}</p>

    </div>
  );
}

function CategoryLabel({ category }) {

  const item = categories[category] || categories.ART;

  const Icon = item.icon;

  return (

    <span
      className="creative-category-label"
      style={{ color: item.color }}
    >

      <Icon size={14} />

      {item.label}

    </span>
  );
}

function CreationImage({ item }) {

  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [item.imageUrl]);

  const category =
    categories[item.category] || categories.ART;

  const Icon = category.icon;

  return (

    <div
      className="creative-image"
      style={{
        "--category-color": category.color,
      }}
    >

      {item.imageUrl && !failed ? (

        <img
          src={item.imageUrl}
          alt={item.title}
          loading="lazy"
          onError={() => setFailed(true)}
        />

      ) : (

        <Icon size={60} strokeWidth={1.3} />

      )}

    </div>
  );
}

export default function CreativeWorld() {

  const { refreshUser } = useAuth();

  const [tab, setTab] = useState("PROMPTS");

  const [category, setCategory] = useState("");

  const [keyword, setKeyword] = useState("");

  const [prompts, setPrompts] = useState([]);

  const [history, setHistory] = useState([]);

  const [creations, setCreations] = useState([]);

  const [gallery, setGallery] = useState([]);

  const [journal, setJournal] = useState([]);

  const [loading, setLoading] = useState(true);

  const [errors, setErrors] = useState([]);

  const [busy, setBusy] = useState(false);

  const [reloadKey, setReloadKey] = useState(0);

  const [galleryPage, setGalleryPage] = useState(0);

  const [hasMoreGallery, setHasMoreGallery] =
    useState(false);

  const [selectedPrompt, setSelectedPrompt] =
    useState(null);

  const [reflection, setReflection] = useState("");

  const [creationForm, setCreationForm] =
    useState(emptyCreation);
  const [imagePending, setImagePending] = useState(false);

  const [editingCreation, setEditingCreation] =
    useState(null);

  const [showCreationForm, setShowCreationForm] =
    useState(false);

  const [journalForm, setJournalForm] =
    useState(emptyJournal);

  const [editingJournal, setEditingJournal] =
    useState(null);

  const [showJournalForm, setShowJournalForm] =
    useState(false);

  const reload = () =>
    setReloadKey(value => value + 1);

  // LOAD ALL CREATIVE WORLD DATA

  useEffect(() => {

    let active = true;

    setLoading(true);

    setErrors([]);

    const load = async () => {

      const results = await Promise.allSettled([

        getCreativePrompts(),

        getCreativeHistory(),

        getMyCreations(),

        getCreativeGallery(),

        getCreativeJournal(),
      ]);

      if (!active) return;

      const setters = [
        setPrompts,
        setHistory,
        setCreations,
        setGallery,
        setJournal,
      ];

      const names = [
        "Creative prompts",
        "Challenge history",
        "My creations",
        "Creative gallery",
        "Creative journal",
      ];

      const failed = [];

      results.forEach((result, index) => {

        if (result.status === "fulfilled") {

          setters[index](result.value);

          if (index === 3) {

            setGalleryPage(0);

            setHasMoreGallery(
              result.value.length === 30
            );
          }

        } else {

          failed.push(names[index]);
        }
      });

      setErrors(failed);

      setLoading(false);
    };

    load();

    return () => {
      active = false;
    };

  }, [reloadKey]);

  // FILTER DATA

  const matchesSearch = item => {

    const search = keyword.trim().toLowerCase();

    return [

      item.title,

      item.description,

      item.content,

      item.fullName,

    ].some(value =>
      value?.toLowerCase().includes(search)
    );
  };

  const matchesCategory = item =>
    !category || item.category === category;

  const filteredPrompts = prompts.filter(item =>
    matchesCategory(item) && matchesSearch(item)
  );

  const filteredCreations = creations.filter(item =>
    matchesCategory(item) && matchesSearch(item)
  );

  const filteredGallery = gallery.filter(item =>
    matchesCategory(item) && matchesSearch(item)
  );

  const filteredJournal = journal.filter(matchesSearch);

  const totalXp = history.reduce(
    (sum, item) => sum + item.xpEarned,
    0
  );

  const changeTab = value => {

    setTab(value);

    setKeyword("");

    setCategory("");

    setSelectedPrompt(null);
  };

  // COMMON ACTION HANDLER

  const performAction = async (
    action,
    successMessage,
    afterSuccess
  ) => {

    if (busy) return;

    setBusy(true);

    try {

      const result = await action();

      if (successMessage) {

        toast.success(successMessage);
      }

      if (afterSuccess) {

        await afterSuccess(result);
      }

      reload();

    } catch (error) {

      toast.error(

        error.response?.data?.message ||

        "Unable to complete this action."
      );

    } finally {

      setBusy(false);
    }
  };

  // COMPLETE CREATIVE CHALLENGE

  const handleComplete = event => {

    event.preventDefault();

    if (!selectedPrompt) return;

    if (reflection.trim().length < 10) {

      toast.error(
        "Write at least 10 characters about your experience."
      );

      return;
    }

    performAction(

      () => completeCreativeChallenge(
        selectedPrompt.id,
        reflection.trim()
      ),

      null,

      async result => {

        if (result.alreadyCompleted) {

          toast.success("Challenge already completed.");

        } else {

          toast.success(
            `Challenge completed! +${result.xpEarned} XP`
          );
        }

        setSelectedPrompt(null);

        setReflection("");

        try {

          await refreshUser();

        } catch {

          toast.error(
            "XP saved. Refresh the page to update your profile."
          );
        }
      }
    );
  };

  // CREATE OR EDIT CREATION

  const openCreationForm = item => {

    setEditingCreation(item?.id || null);

    setCreationForm(

      item

        ? {
            title: item.title,
            category: item.category,
            description: item.description,
            imageUrl: item.imageUrl || "",
          }

        : { ...emptyCreation }
    );

    setShowCreationForm(true);

    changeTab("CREATIONS");
  };

  const handleSaveCreation = event => {

    event.preventDefault();
    if (imagePending) {
  toast.error("Please upload your artwork first.");
  return;
}

    performAction(

      () => saveCreation(
        editingCreation,
        {
          ...creationForm,
          title: creationForm.title.trim(),
          description: creationForm.description.trim(),
          imageUrl: creationForm.imageUrl.trim(),
        }
      ),

      editingCreation
        ? "Creation updated!"
        : "Creation saved privately!",

      () => {

        setShowCreationForm(false);

        setEditingCreation(null);

        setCreationForm({ ...emptyCreation });
      }
    );
  };

  // CREATE OR EDIT JOURNAL

  const openJournalForm = item => {

    setEditingJournal(item?.id || null);

    setJournalForm(

      item

        ? {
            title: item.title,
            content: item.content,
          }

        : { ...emptyJournal }
    );

    setShowJournalForm(true);
  };

  const handleSaveJournal = event => {

    event.preventDefault();

    performAction(

      () => saveCreativeJournal(
        editingJournal,
        {
          title: journalForm.title.trim(),
          content: journalForm.content.trim(),
        }
      ),

      editingJournal
        ? "Journal updated!"
        : "Idea saved to your private journal!",

      () => {

        setShowJournalForm(false);

        setEditingJournal(null);

        setJournalForm({ ...emptyJournal });
      }
    );
  };

  // LOAD MORE GALLERY CREATIONS

  const loadMoreGallery = async () => {

    if (busy) return;

    setBusy(true);

    try {

      const nextPage = galleryPage + 1;

      const data = await getCreativeGallery(nextPage);

      setGallery(previous => {

        const merged = new Map(

          [...previous, ...data].map(item => [
            item.id,
            item,
          ])
        );

        return Array.from(merged.values());
      });

      setGalleryPage(nextPage);

      setHasMoreGallery(data.length === 30);

    } catch {

      toast.error("Unable to load more creations.");

    } finally {

      setBusy(false);
    }
  };

  const formatDate = value =>
    new Date(value).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  // CREATION CARD

  const renderCreation = (item, personal = false) => (

    <article
      key={item.id}
      className="creative-card"
    >

      <CreationImage item={item} />

      <div className="creative-card-body">

        <CategoryLabel category={item.category} />

        <h3>{item.title}</h3>

        <p className="creative-preserve">
          {item.description}
        </p>

        {!personal && (

          <Link
            className="creative-author"
            to={`/profile/${item.username}`}
          >

            By {item.fullName}

          </Link>

        )}

        <div className="creative-meta">

          <Clock size={14} />

          {formatDate(item.createdAt)}

          {personal && (

            <span className="creative-visibility">

              {item.published

                ? <Globe size={14} />

                : <Lock size={14} />}

              {item.published ? "Public" : "Private"}

            </span>

          )}

        </div>

        {personal && (

          <div className="creative-actions">

            <button
              className="creative-secondary"
              disabled={busy}
              onClick={() => openCreationForm(item)}
            >

              <Pencil size={15} />

              Edit

            </button>

            <button
              className="creative-danger"
              disabled={busy}
              onClick={() => {

                if (
                  window.confirm(
                    "Delete this creation?"
                  )
                ) {

                  performAction(
                    () => deleteCreation(item.id),
                    "Creation deleted"
                  );
                }
              }}
            >

              <Trash2 size={15} />

              Delete

            </button>

            <button
              className="creative-primary"
              disabled={busy}
              onClick={() => {

                if (item.published) {

                  performAction(

                    () => unpublishCreation(item.id),

                    "Creation removed from gallery"
                  );

                } else {

                  performAction(

                    () => publishCreation(item.id),

                    "Published to Creative Gallery!"
                  );
                }
              }}
            >

              {item.published

                ? <Lock size={15} />

                : <Globe size={15} />}

              {item.published ? "Unpublish" : "Publish"}

            </button>

            {item.published && (

              <button
                className="creative-secondary"
                disabled={busy}
                onClick={() => {

                  if (
                    window.confirm(
                      "Share this creation as a new social feed post?"
                    )
                  ) {

                    performAction(

                      () => shareCreation(item.id),

                      "Shared to your social feed!"
                    );
                  }
                }}
              >

                <Share2 size={15} />

                Share

              </button>

            )}

          </div>

        )}

      </div>

    </article>
  );

  return (

    <div className="wv-dashboard">

      <Sidebar selectedWorld="CREATIVE" />

      <div className="wv-main-layout">

        <Topbar />

        <div className="wv-dashboard-content">

          <main className="wv-feed creative-page">

            {/* HERO */}

            <motion.section
              className="creative-hero"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
            >

              <div>

                <span className="creative-eyebrow">

                  THE WORLD OF IMAGINATION

                </span>

                <h1>Creative World</h1>

                <p>

                  Imagine freely, explore your talents,
                  create meaningful experiences and
                  inspire the world around you.

                </p>

                <button
                  className="creative-primary"
                  onClick={() => openCreationForm()}
                >

                  <Plus size={18} />

                  Create Something

                </button>

              </div>

              <div className="creative-hero-art">

                <Palette size={100} strokeWidth={1.2} />

                <Sparkles
                  size={26}
                  className="creative-sparkle"
                />

              </div>

            </motion.section>

            {/* STATISTICS */}

            <div className="creative-stats">

              <div>

                <Trophy size={23} />

                <strong>{history.length}</strong>

                <span>Challenges Done</span>

              </div>

              <div>

                <Palette size={23} />

                <strong>{creations.length}</strong>

                <span>My Creations</span>

              </div>

              <div>

                <Zap size={23} />

                <strong>{totalXp}</strong>

                <span>Creative XP</span>

              </div>

            </div>

            {/* FEATURE TABS */}

            <div className="creative-tabs">

              {tabs.map(item => {

                const Icon = item.icon;

                return (

                  <button
                    key={item.value}
                    className={
                      tab === item.value ? "active" : ""
                    }
                    onClick={() => changeTab(item.value)}
                  >

                    <Icon size={20} />

                    {item.label}

                  </button>
                );
              })}

            </div>

            {errors.length > 0 && (

              <div className="wv-panel creative-error">

                <p>

                  Unable to load: {errors.join(", ")}

                </p>

                <button
                  className="creative-secondary"
                  onClick={reload}
                >

                  Retry

                </button>

              </div>

            )}

            {loading ? (

              <div className="wv-panel creative-empty">

                <LoaderCircle className="spin" />

                Loading Creative World...

              </div>

            ) : (

              <>

                {/* SEARCH AND CATEGORY FILTER */}

                <div className="creative-search">

                  <Search size={18} />

                  <input
                    value={keyword}
                    placeholder="Search creative ideas..."
                    onChange={event =>
                      setKeyword(event.target.value)
                    }
                  />

                </div>

                {tab !== "JOURNAL"
                  && tab !== "SHARE" && (

                  <div className="creative-categories">

                    <button
                      className={!category ? "active" : ""}
                      onClick={() => setCategory("")}
                    >

                      All

                    </button>

                    {Object.entries(categories).map(
                      ([value, item]) => {

                        const Icon = item.icon;

                        return (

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

                            <Icon
                              size={15}
                              color={item.color}
                            />

                            {item.label}

                          </button>
                        );
                      }
                    )}

                  </div>

                )}

                {/* CREATIVE PROMPTS AND CHALLENGES */}

                {(tab === "PROMPTS"
                  || tab === "CHALLENGES") && (

                  <section>

                    <div className="creative-heading">

                      <h2>

                        {tab === "PROMPTS"

                          ? "Find Your Inspiration"

                          : "Creative Challenges"}

                      </h2>

                      <p>

                        Explore new ideas and turn your
                        imagination into real experiences.

                      </p>

                    </div>

                    {selectedPrompt && (

                      <form
                        className="wv-panel creative-form"
                        onSubmit={handleComplete}
                      >

                        <div className="creative-form-heading">

                          <h3>{selectedPrompt.title}</h3>

                          <button
                            type="button"
                            className="creative-icon-button"
                            onClick={() =>
                              setSelectedPrompt(null)
                            }
                          >

                            <X size={20} />

                          </button>

                        </div>

                        <p>{selectedPrompt.description}</p>

                        <label>

                          Describe what you created
                          or experienced

                        </label>

                        <textarea
                          value={reflection}
                          required
                          minLength={10}
                          maxLength={2000}
                          rows={5}
                          placeholder="What did you create? What did you learn?"
                          onChange={event =>
                            setReflection(event.target.value)
                          }
                        />

                        <button
                          type="submit"
                          className="creative-primary"
                          disabled={busy}
                        >

                          <CheckCircle2 size={17} />

                          Complete & Earn
                          {" "}{selectedPrompt.xpReward} XP

                        </button>

                      </form>

                    )}

                    {filteredPrompts.length === 0 ? (

                      <EmptyState
                        icon={Lightbulb}
                        title="No prompts found"
                        description="Try another category or search."
                      />

                    ) : (

                      <div className="creative-grid">

                        {filteredPrompts.map(item => {

                          const currentCategory =
                            categories[item.category];

                          const Icon =
                            currentCategory.icon;

                          return (

                            <article
                              key={item.id}
                              className="creative-card"
                            >

                              <div
                                className="creative-prompt-art"
                                style={{
                                  "--category-color":
                                    currentCategory.color,
                                }}
                              >

                                <Icon
                                  size={55}
                                  strokeWidth={1.3}
                                />

                              </div>

                              <div className="creative-card-body">

                                <CategoryLabel
                                  category={item.category}
                                />

                                <h3>{item.title}</h3>

                                <p>{item.description}</p>

                                <div className="creative-meta">

                                  <Clock size={14} />

                                  {item.durationMinutes} min

                                  <span className="creative-xp">

                                    <Zap size={14} />

                                    +{item.xpReward} XP

                                  </span>

                                </div>

                                <button
                                  className="creative-primary"
                                  disabled={item.completed || busy}
                                  onClick={() => {

                                    setSelectedPrompt(item);

                                    setReflection("");

                                    window.scrollTo({
                                      top: 0,
                                      behavior: "smooth",
                                    });
                                  }}
                                >

                                  {item.completed

                                    ? <CheckCircle2 size={17} />

                                    : <Sparkles size={17} />}

                                  {item.completed

                                    ? "Completed"

                                    : "Complete Challenge"}

                                </button>

                              </div>

                            </article>
                          );
                        })}

                      </div>

                    )}

                    {tab === "CHALLENGES" && (

                      <div className="creative-history">

                        <div className="creative-heading">

                          <h2>

                            <History size={22} />

                            Challenge History

                          </h2>

                        </div>

                        {history.length === 0 ? (

                          <EmptyState
                            icon={Trophy}
                            title="No completed challenges"
                            description="Complete your first creative activity."
                          />

                        ) : (

                          history.map(item => (

                            <article
                              key={item.id}
                              className="wv-panel creative-history-card"
                            >

                              <div className="creative-meta">

                                <CheckCircle2
                                  size={18}
                                  color="#4ADE80"
                                />

                                {formatDate(item.completedAt)}

                                <span className="creative-xp">

                                  +{item.xpEarned} XP

                                </span>

                              </div>

                              <h3>{item.title}</h3>

                              <p className="creative-preserve">

                                {item.reflection}

                              </p>

                            </article>
                          ))
                        )}

                      </div>

                    )}

                  </section>

                )}

                {/* MY CREATIONS */}

                {tab === "CREATIONS" && (

                  <section>

                    <div className="creative-heading">

                      <h2>My Creations</h2>

                      <p>

                        Your personal collection of creative
                        experiences.

                      </p>

                    </div>

                    <button
                      className="creative-primary creative-add"
                      onClick={() => openCreationForm()}
                    >

                      <Plus size={17} />

                      New Creation

                    </button>

                    {showCreationForm && (

                      <form
                        className="wv-panel creative-form"
                        onSubmit={handleSaveCreation}
                      >

                        <div className="creative-form-heading">

                          <h3>

                            {editingCreation

                              ? "Edit Creation"

                              : "Create Something New"}

                          </h3>

                          <button
                            type="button"
                            className="creative-icon-button"
                            onClick={() =>
                              setShowCreationForm(false)
                            }
                          >

                            <X size={20} />

                          </button>

                        </div>

                        <label>Creation Title</label>

                        <input
                          required
                          maxLength={150}
                          value={creationForm.title}
                          onChange={event =>
                            setCreationForm(previous => ({
                              ...previous,
                              title: event.target.value,
                            }))
                          }
                          placeholder="Give your creation a title"
                        />

                        <label>Category</label>

                        <select
                          value={creationForm.category}
                          onChange={event =>
                            setCreationForm(previous => ({
                              ...previous,
                              category: event.target.value,
                            }))
                          }
                        >

                          {Object.entries(categories).map(
                            ([value, item]) => (

                              <option
                                key={value}
                                value={value}
                              >

                                {item.label}

                              </option>
                            )
                          )}

                        </select>

                        <label>Description</label>

                        <textarea
                          required
                          rows={5}
                          maxLength={1800}
                          value={creationForm.description}
                          onChange={event =>
                            setCreationForm(previous => ({
                              ...previous,
                              description: event.target.value,
                            }))
                          }
                          placeholder="Tell us about your creation..."
                        />

                        <ImageUploader
  key={editingCreation?.id || "new-creation"}
  value={creationForm.imageUrl}
  label="Upload your creative artwork"
  disabled={busy}
  onPendingChange={setImagePending}
  onChange={imageUrl =>
    setCreationForm(previous => ({
      ...previous,
      imageUrl,
    }))
  }
/>

                        <small className="creative-muted">

                          New creations are private until
                          you publish them. Editing a public
                          creation updates the gallery.

                        </small>

                        <button
                          type="submit"
                          className="creative-primary"
                          disabled={busy}
                        >

                          {busy

                            ? "Saving..."

                            : "Save Creation"}

                        </button>

                      </form>

                    )}

                    {filteredCreations.length === 0 ? (

                      <EmptyState
                        icon={Palette}
                        title="No creations found"
                        description="Create something original and save it here."
                      />

                    ) : (

                      <div className="creative-grid">

                        {filteredCreations.map(item =>
                          renderCreation(item, true)
                        )}

                      </div>

                    )}

                  </section>

                )}

                {/* PUBLIC CREATIVE GALLERY */}

                {tab === "GALLERY" && (

                  <section>

                    <div className="creative-heading">

                      <h2>Creative Gallery</h2>

                      <p>

                        Discover original creations shared
                        by the WonderVerse community.

                      </p>

                    </div>

                    {filteredGallery.length === 0 ? (

                      <EmptyState
                        icon={Image}
                        title="No published creations found"
                        description="Publish your creations to inspire other explorers."
                      />

                    ) : (

                      <div className="creative-grid">

                        {filteredGallery.map(item =>
                          renderCreation(item)
                        )}

                      </div>

                    )}

                    {hasMoreGallery && (

                      <button
                        className="creative-secondary creative-add"
                        disabled={busy}
                        onClick={loadMoreGallery}
                      >

                        Load More

                      </button>

                    )}

                  </section>

                )}

                {/* PRIVATE CREATIVE JOURNAL */}

                {tab === "JOURNAL" && (

                  <section>

                    <div className="creative-heading">

                      <h2>Creative Journal</h2>

                      <p>

                        Your private space for ideas,
                        inspiration and creative thoughts.

                      </p>

                    </div>

                    <div className="creative-private-note">

                      <Lock size={17} />

                      Only you can access your journal.

                    </div>

                    <button
                      className="creative-primary creative-add"
                      onClick={() => openJournalForm()}
                    >

                      <Plus size={17} />

                      New Journal Entry

                    </button>

                    {showJournalForm && (

                      <form
                        className="wv-panel creative-form"
                        onSubmit={handleSaveJournal}
                      >

                        <div className="creative-form-heading">

                          <h3>

                            {editingJournal

                              ? "Edit Journal Entry"

                              : "Capture Your Inspiration"}

                          </h3>

                          <button
                            type="button"
                            className="creative-icon-button"
                            onClick={() =>
                              setShowJournalForm(false)
                            }
                          >

                            <X size={20} />

                          </button>

                        </div>

                        <label>Title</label>

                        <input
                          required
                          maxLength={150}
                          value={journalForm.title}
                          onChange={event =>
                            setJournalForm(previous => ({
                              ...previous,
                              title: event.target.value,
                            }))
                          }
                          placeholder="Name your idea"
                        />

                        <label>Your Thoughts</label>

                        <textarea
                          required
                          rows={6}
                          maxLength={3000}
                          value={journalForm.content}
                          onChange={event =>
                            setJournalForm(previous => ({
                              ...previous,
                              content: event.target.value,
                            }))
                          }
                          placeholder="What inspired you today?"
                        />

                        <button
                          className="creative-primary"
                          type="submit"
                          disabled={busy}
                        >

                          <BookOpen size={17} />

                          Save Journal Entry

                        </button>

                      </form>

                    )}

                    {filteredJournal.length === 0 ? (

                      <EmptyState
                        icon={BookOpen}
                        title="No journal entries found"
                        description="Capture your first creative thought."
                      />

                    ) : (

                      <div className="creative-journal-list">

                        {filteredJournal.map(item => (

                          <article
                            key={item.id}
                            className="wv-panel creative-journal-card"
                          >

                            <div className="creative-meta">

                              <Lock size={14} />

                              Private Entry

                              <span>

                                {formatDate(item.updatedAt)}

                              </span>

                            </div>

                            <h3>{item.title}</h3>

                            <p className="creative-preserve">

                              {item.content}

                            </p>

                            <div className="creative-actions">

                              <button
                                className="creative-secondary"
                                disabled={busy}
                                onClick={() =>
                                  openJournalForm(item)
                                }
                              >

                                <Pencil size={15} />

                                Edit

                              </button>

                              <button
                                className="creative-danger"
                                disabled={busy}
                                onClick={() => {

                                  if (
                                    window.confirm(
                                      "Delete this journal entry?"
                                    )
                                  ) {

                                    performAction(

                                      () =>
                                        deleteCreativeJournal(
                                          item.id
                                        ),

                                      "Journal entry deleted"
                                    );
                                  }
                                }}
                              >

                                <Trash2 size={15} />

                                Delete

                              </button>

                            </div>

                          </article>
                        ))}

                      </div>

                    )}

                  </section>

                )}

                {/* SHARE CREATIONS */}

                {tab === "SHARE" && (

                  <section>

                    <div className="creative-heading">

                      <h2>Share Your Creativity</h2>

                      <p>

                        Publish your creations and share
                        them with the WonderVerse social feed.

                      </p>

                    </div>

                    <div className="wv-panel creative-share-note">

                      <Share2 size={28} />

                      <h3>Inspire Other Explorers</h3>

                      <p>

                        Publish a creation first. Sharing
                        creates a separate post on your
                        social feed.

                      </p>

                      <Link
                        className="creative-secondary"
                        to="/home"
                      >

                        View Social Feed

                      </Link>

                    </div>

                    {filteredCreations.length === 0 ? (

                      <EmptyState
                        icon={Share2}
                        title="Nothing to share yet"
                        description="Save your first creation in My Creations."
                      />

                    ) : (

                      <div className="creative-grid">

                        {filteredCreations.map(item =>
                          renderCreation(item, true)
                        )}

                      </div>

                    )}

                  </section>

                )}

              </>

            )}

          <WorldCommunity world="CREATIVE" />
          </main>

          <RightSidebar />

        </div>

      </div>

    </div>
  );
}