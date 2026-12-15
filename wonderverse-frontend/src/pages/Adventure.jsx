import WorldCommunity from "../components/dashboard/WorldCommunity";
import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import { motion } from "framer-motion";

import {
  Compass,
  Sparkles,
  Clock,
  House,
  Trees,
  Globe,
  Zap,
  ShieldCheck,
  LoaderCircle,
  ChevronDown,
  Play,
  BookOpen,
  CheckCircle2,
} from "lucide-react";

import toast from "react-hot-toast";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import RightSidebar from "../components/dashboard/RightSidebar";

import MyAdventures from "../components/adventure/MyAdventures";

import { useAuth } from "../context/AuthContext";

import {
  recommendAdventures,
} from "../api/adventureApi";

import {
  getOnboardingPreferences,
} from "../api/onboardingApi";

import {
  startAdventure,
  getMyAdventures,
} from "../api/userAdventureApi";

import "../styles/adventure.css";
import "../styles/adventureJourney.css";

const moods = [
  { value: "CURIOUS", label: "Curious", emoji: "🤔" },
  { value: "ENERGETIC", label: "Energetic", emoji: "⚡" },
  { value: "RELAXED", label: "Relaxed", emoji: "😌" },
  { value: "STRESSED", label: "Stressed", emoji: "🌿" },
  { value: "CREATIVE", label: "Creative", emoji: "🎨" },
  { value: "BORED", label: "Bored", emoji: "😴" },
];

const durations = [10, 15, 30, 60, 120];

const environments = [
  { value: "INDOOR", label: "Indoor", icon: House },
  { value: "OUTDOOR", label: "Outdoor", icon: Trees },
  { value: "ANYWHERE", label: "Anywhere", icon: Globe },
];

export default function Adventure() {

  const navigate = useNavigate();

  const { user, refreshUser } = useAuth();

  const [mood, setMood] = useState("CURIOUS");

  const [duration, setDuration] = useState(30);

  const [environment, setEnvironment] =
    useState("ANYWHERE");

  const [quests, setQuests] = useState([]);

  const [adventures, setAdventures] = useState([]);

  const [activeTab, setActiveTab] =
    useState("DISCOVER");

  const [loading, setLoading] = useState(false);

  const [initialLoading, setInitialLoading] =
    useState(true);

  const [historyReady, setHistoryReady] =
    useState(false);

  const [startingId, setStartingId] = useState(null);

  const [generated, setGenerated] = useState(false);

  const [error, setError] = useState("");

  const [historyError, setHistoryError] = useState("");

  const [expandedQuest, setExpandedQuest] =
    useState(null);

  // Load preferences and adventure history

  useEffect(() => {

    let active = true;

    const initialize = async () => {

      const [preferences, history] =
        await Promise.allSettled([

          getOnboardingPreferences(),

          getMyAdventures(),
        ]);

      if (!active) return;

      if (preferences.status === "fulfilled") {

        const data = preferences.value;

        if (durations.includes(
          data.adventureMinutes
        )) {

          setDuration(data.adventureMinutes);
        }

        if (environments.some(
          item =>
            item.value === data.adventurePreference
        )) {

          setEnvironment(
            data.adventurePreference
          );
        }
      }

      if (history.status === "fulfilled") {

        setAdventures(history.value);
        setHistoryReady(true);

      } else {

        setHistoryError(
          "Unable to load your adventures. Please retry."
        );
      }

      setInitialLoading(false);
    };

    initialize();

    return () => {

      active = false;
    };

  }, []);

  const reloadHistory = async () => {

    try {

      const data = await getMyAdventures();

      setAdventures(data);

      setHistoryReady(true);

      setHistoryError("");

    } catch {

      setHistoryError(
        "Unable to refresh adventure history."
      );
    }
  };

  // Update adventure and global user XP

  const handleAdventureChanged = async (updated) => {

    setAdventures(previous => [

      updated,

      ...previous.filter(
        item => item.id !== updated.id
      ),
    ]);

    try {

      await refreshUser();

    } catch {

      toast.error(
        "Experience saved. Refresh the page to update XP."
      );
    }
  };

  // Generate personalized recommendations

  const handleGenerate = async () => {

    if (loading || initialLoading) return;

    setLoading(true);
    setError("");
    setQuests([]);
    setGenerated(false);
    setExpandedQuest(null);

    try {

      const data = await recommendAdventures({

        mood,

        durationMinutes: duration,

        environment,
      });

      setQuests(data);
      setGenerated(true);

      if (data.length > 0) {

        toast.success("Your adventures are ready!");
      }

    } catch (error) {

      setError(
        error.response?.data?.message ||
        "Unable to generate adventures"
      );

    } finally {

      setLoading(false);
    }
  };

  // Start selected adventure

  const handleStart = async (questId) => {

    if (startingId !== null) return;

    setStartingId(questId);

    try {

      const result = await startAdventure(questId);

      await handleAdventureChanged(result);

      setActiveTab("MY_ADVENTURES");

      toast.success("Your adventure has started!");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to start adventure"
      );

    } finally {

      setStartingId(null);
    }
  };

  const ongoingCount = adventures.filter(
    item => item.status === "IN_PROGRESS"
  ).length;

  const completedCount = adventures.filter(
    item => item.status === "COMPLETED"
  ).length;

  const adventureXp = adventures.reduce(
    (total, item) => total + item.xpEarned,
    0
  );

  return (

    <div className="wv-dashboard">

      <Sidebar
        selectedWorld="ADVENTURE"
        onSelectWorld={() => navigate("/home")}
      />

      <div className="wv-main-layout">

        <Topbar />

        <div className="wv-dashboard-content">

          <main className="wv-feed">

            <motion.section
              className="adv-hero"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >

              <div className="adv-hero-content">

                <div className="adv-eyebrow">

                  <Compass size={17} />

                  ADVENTURE WORLD

                </div>

                <h1>Make today an adventure.</h1>

                <p>
                  Discover something new, earn XP
                  and create meaningful memories.
                </p>

                <span className="adv-hero-tag">

                  <Sparkles size={15} />

                  Personalized for you

                </span>

              </div>

              <motion.div
                className="adv-hero-compass"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >

                <Compass size={140} />

              </motion.div>

            </motion.section>

            {/* Adventure statistics */}

            <div className="adv-stat-grid">

              <div className="wv-panel adv-stat">

                <Compass color="#4ADE80" />

                <strong>
                  {historyReady ? ongoingCount : "—"}
                </strong>

                <span>Ongoing</span>

              </div>

              <div className="wv-panel adv-stat">

                <CheckCircle2 color="#2DD4BF" />

                <strong>
                  {historyReady ? completedCount : "—"}
                </strong>

                <span>Completed</span>

              </div>

              <div className="wv-panel adv-stat">

                <Zap color="#FBBF24" />

                <strong>
                  {historyReady ? adventureXp : "—"}
                </strong>

                <span>Adventure XP</span>

              </div>

            </div>

            <div className="wv-panel adv-total-xp">

              <Zap size={20} color="#FBBF24" />

              <span>Your total WonderVerse XP</span>

              <strong>{user?.xp || 0} XP</strong>

            </div>

            {/* Main navigation tabs */}

            <div className="adv-main-tabs">

              <button
                type="button"
                className={
                  activeTab === "DISCOVER"
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setActiveTab("DISCOVER")
                }
              >

                <Compass size={19} />

                Discover Adventures

              </button>

              <button
                type="button"
                className={
                  activeTab === "MY_ADVENTURES"
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setActiveTab("MY_ADVENTURES")
                }
              >

                <BookOpen size={19} />

                My Adventures

              </button>

            </div>

            {historyError && (

              <div className="wv-panel adv-error">

                <p>{historyError}</p>

                <button
                  type="button"
                  className="adv-details-button"
                  onClick={reloadHistory}
                >

                  Retry

                </button>

              </div>

            )}

            {activeTab === "MY_ADVENTURES" ? (

              initialLoading ? (

                <div className="wv-panel adv-empty">

                  <LoaderCircle className="spin" />

                  <p>Loading adventures...</p>

                </div>

              ) : historyReady ? (

                <MyAdventures
                  adventures={adventures}
                  onChanged={handleAdventureChanged}
                />

              ) : null

            ) : (

              <>

                {/* Recommendation generator */}

                <section className="wv-panel adv-generator">

                  <h2>Design your adventure</h2>

                  <p className="adv-muted">

                    Choose how you want to experience today.

                  </p>

                  <fieldset
                    className="adv-fieldset"
                    disabled={loading || initialLoading}
                  >

                    <h3>How are you feeling today?</h3>

                    <div className="adv-mood-grid">

                      {moods.map(item => (

                        <button
                          type="button"
                          key={item.value}
                          aria-pressed={mood === item.value}
                          className={`adv-mood ${
                            mood === item.value
                              ? "active"
                              : ""
                          }`}
                          onClick={() =>
                            setMood(item.value)
                          }
                        >

                          <span>{item.emoji}</span>

                          <strong>{item.label}</strong>

                        </button>

                      ))}

                    </div>

                    <h3>

                      <Clock size={17} />

                      How much time do you have?

                    </h3>

                    <div className="adv-duration-grid">

                      {durations.map(minutes => (

                        <button
                          type="button"
                          key={minutes}
                          aria-pressed={duration === minutes}
                          className={
                            duration === minutes
                              ? "active"
                              : ""
                          }
                          onClick={() =>
                            setDuration(minutes)
                          }
                        >

                          {minutes} min

                        </button>

                      ))}

                    </div>

                    <h3>Where would you like to explore?</h3>

                    <div className="adv-environment-grid">

                      {environments.map(item => {

                        const Icon = item.icon;

                        return (

                          <button
                            type="button"
                            key={item.value}
                            aria-pressed={
                              environment === item.value
                            }
                            className={
                              environment === item.value
                                ? "active"
                                : ""
                            }
                            onClick={() =>
                              setEnvironment(item.value)
                            }
                          >

                            <Icon size={23} />

                            {item.label}

                          </button>

                        );
                      })}

                    </div>

                  </fieldset>

                  <button
                    type="button"
                    className="adv-generate-button"
                    disabled={loading || initialLoading}
                    onClick={handleGenerate}
                  >

                    {loading || initialLoading ? (

                      <LoaderCircle
                        size={20}
                        className="spin"
                      />

                    ) : (

                      <Sparkles size={20} />

                    )}

                    {initialLoading

                      ? "Loading preferences..."

                      : loading

                      ? "Finding adventures..."

                      : "Generate My Adventure"}

                  </button>

                  <p className="adv-generator-note">

                    Recommendations use your
                    saved interests and preferences.

                  </p>

                </section>

                {error && (

                  <div className="wv-panel adv-error">

                    {error}

                  </div>

                )}

                {generated && quests.length === 0 && (

                  <div className="wv-panel adv-empty">

                    <Compass size={40} />

                    <h3>No matching adventures</h3>

                    <p>

                      Try a longer duration or
                      select Anywhere.

                    </p>

                  </div>

                )}

                {quests.length > 0 && (

                  <section className="adv-results">

                    <div className="adv-results-heading">

                      <h2>Your recommended adventures</h2>

                      <p>Choose your next experience.</p>

                    </div>

                    {quests.map((quest, index) => {

                      const existing = adventures.find(
                        item => item.questId === quest.id
                      );

                      const completed =
                        existing?.status === "COMPLETED";

                      const ongoing =
                        existing?.status === "IN_PROGRESS";

                      return (

                        <motion.article
                          key={quest.id}
                          className="wv-panel adv-quest-card"
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >

                          <div className="adv-quest-top">

                            <div className="adv-quest-icon">

                              <Compass size={27} />

                            </div>

                            <span className="adv-match">

                              {quest.matchScore}/100 match

                            </span>

                          </div>

                          <span className="adv-category">

                            {quest.category}

                          </span>

                          <h2>{quest.title}</h2>

                          <p>{quest.description}</p>

                          <div className="adv-quest-meta">

                            <span>

                              <Clock size={16} />

                              {quest.durationMinutes} min

                            </span>

                            <span>

                              <Globe size={16} />

                              {quest.environment}

                            </span>

                            <span className="adv-xp">

                              <Zap size={16} />

                              +{quest.xpReward} XP

                            </span>

                          </div>

                          <button
                            type="button"
                            className="adv-details-button"
                            aria-expanded={
                              expandedQuest === quest.id
                            }
                            onClick={() =>
                              setExpandedQuest(
                                expandedQuest === quest.id
                                  ? null
                                  : quest.id
                              )
                            }
                          >

                            {expandedQuest === quest.id

                              ? "Hide adventure details"

                              : "View adventure details"}

                            <ChevronDown size={18} />

                          </button>

                          {expandedQuest === quest.id && (

                            <div className="adv-instructions">

                              <h3>How to complete</h3>

                              <ol>

                                {quest.instructions
                                  .split("\n")
                                  .filter(Boolean)
                                  .map((step, i) => (

                                    <li key={i}>{step}</li>

                                  ))}

                              </ol>

                              <div className="adv-safety">

                                <ShieldCheck size={20} />

                                <p>{quest.safetyTip}</p>

                              </div>

                            </div>

                          )}

                          <button
                            type="button"
                            className="adv-complete-button"
                            disabled={
                              completed ||
                              startingId !== null ||
                              !historyReady
                            }
                            onClick={() => {

                              if (ongoing) {

                                setActiveTab("MY_ADVENTURES");

                              } else {

                                handleStart(quest.id);
                              }
                            }}
                          >

                            {startingId === quest.id ? (

                              <LoaderCircle
                                size={19}
                                className="spin"
                              />

                            ) : completed ? (

                              <CheckCircle2 size={19} />

                            ) : (

                              <Play size={19} />

                            )}

                            {completed

                              ? "Already Completed"

                              : ongoing

                              ? "Continue Adventure"

                              : startingId === quest.id

                              ? "Starting..."

                              : existing?.status === "CANCELLED"

                              ? "Restart Adventure"

                              : "Start Adventure"}

                          </button>

                        </motion.article>

                      );
                    })}

                  </section>

                )}

              </>

            )}

          <WorldCommunity world="ADVENTURE" />
          </main>

          <RightSidebar />

        </div>

      </div>

    </div>
  );
}