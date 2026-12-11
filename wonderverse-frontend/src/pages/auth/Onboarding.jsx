import { useEffect, useState } from "react";

import {
  Navigate,
  useNavigate,
} from "react-router-dom";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  Globe,
  Compass,
  Brain,
  Smile,
  Users,
  Palette,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Check,
  Clock,
  House,
  Trees,
  LogOut,
  LoaderCircle,
} from "lucide-react";

import toast from "react-hot-toast";

import Logo from "../../components/Logo";

import { useAuth } from "../../context/AuthContext";

import {
  getInterests,
  completeOnboarding,
} from "../../api/onboardingApi";

const worlds = [
  {
    value: "EXPLORE",
    name: "Explore",
    description: "Cultures and global experiences",
    icon: Globe,
    color: "#38BDF8",
  },
  {
    value: "ADVENTURE",
    name: "Adventure",
    description: "Real-life quests and challenges",
    icon: Compass,
    color: "#4ADE80",
  },
  {
    value: "CURIOSITY",
    name: "Curiosity",
    description: "Discover fascinating knowledge",
    icon: Brain,
    color: "#A78BFA",
  },
  {
    value: "JOY",
    name: "Joy",
    description: "Games, puzzles and happiness",
    icon: Smile,
    color: "#FBBF24",
  },
  {
    value: "CONNECT",
    name: "Connect",
    description: "Meaningful global friendships",
    icon: Users,
    color: "#2DD4BF",
  },
  {
    value: "CREATIVE",
    name: "Creative",
    description: "Express your imagination",
    icon: Palette,
    color: "#F472B6",
  },
];

const countries = [
  "India",
  "Japan",
  "Italy",
  "Brazil",
  "South Korea",
  "Norway",
  "France",
  "Australia",
  "United States",
  "United Kingdom",
  "Canada",
  "Germany",
  "Other",
];

const languages = [
  "English",
  "Telugu",
  "Hindi",
  "Tamil",
  "Japanese",
  "Spanish",
  "French",
  "Korean",
  "Other",
];

const adventureOptions = [
  {
    value: "INDOOR",
    name: "Indoor",
    icon: House,
  },
  {
    value: "OUTDOOR",
    name: "Outdoor",
    icon: Trees,
  },
  {
    value: "ANYWHERE",
    name: "Anywhere",
    icon: Compass,
  },
];

const durations = [10, 15, 30, 60, 120];

const stepTitles = [
  "Welcome",
  "About you",
  "Interests",
  "Your worlds",
  "Adventure",
  "Ready",
];

export default function Onboarding() {
  const navigate = useNavigate();

  const {
    user,
    logout,
    refreshUser,
  } = useAuth();

  const [step, setStep] = useState(0);

  const [interests, setInterests] = useState([]);

  const [loading, setLoading] = useState(true);

  const [loadError, setLoadError] = useState("");

  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    country: "",
    language: "English",
    bio: "",
    interestIds: [],
    preferredWorlds: [],
    adventurePreference: "ANYWHERE",
    adventureMinutes: 30,
  });

  const loadInterests = async () => {
    setLoading(true);
    setLoadError("");

    try {
      const data = await getInterests();

      setInterests(data);
    } catch (error) {
      setLoadError(
        "Unable to load interests. Please retry."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user?.onboardingCompleted) {
      loadInterests();
    }
  }, [user?.onboardingCompleted]);

  const updateField = (name, value) => {
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const toggleSelection = (field, value) => {
    setForm((previous) => ({
      ...previous,

      [field]: previous[field].includes(value)
        ? previous[field].filter(
            (item) => item !== value
          )
        : [...previous[field], value],
    }));
  };

  const validateStep = () => {
    if (
      step === 1 &&
      (!form.country || !form.language)
    ) {
      toast.error(
        "Please select your country and language."
      );

      return false;
    }

    if (
      step === 2 &&
      form.interestIds.length === 0
    ) {
      toast.error(
        "Select at least one interest."
      );

      return false;
    }

    if (
      step === 3 &&
      form.preferredWorlds.length === 0
    ) {
      toast.error(
        "Choose at least one experience world."
      );

      return false;
    }

    return true;
  };

  const nextStep = () => {
    if (!validateStep()) return;

    setStep((previous) =>
      Math.min(previous + 1, 5)
    );
  };

  const previousStep = () => {
    setStep((previous) =>
      Math.max(previous - 1, 0)
    );
  };

  const handleComplete = async () => {
    setSaving(true);

    try {
      await completeOnboarding(form);

      await refreshUser();

      toast.success(
        "Your personal universe is ready!"
      );

      navigate("/home", {
        replace: true,
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to finish onboarding. Please retry."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();

    navigate("/login", {
      replace: true,
    });
  };

  if (user?.onboardingCompleted) {
    return <Navigate to="/home" replace />;
  }

  const selectedInterests = interests.filter(
    (interest) =>
      form.interestIds.includes(interest.id)
  );

  return (
    <main className="onboarding-page">

      <div className="cosmic-glow glow-one" />

      <div className="cosmic-glow glow-two" />

      <header className="onboarding-header">

        <Logo />

        <button
          className="secondary-button"
          onClick={handleLogout}
          disabled={saving}
        >
          <LogOut size={17} />
          Logout
        </button>

      </header>

      <div className="onboarding-container">

        <div className="onboarding-progress">

          <div className="progress-heading">

            <span>
              Step {step + 1} of 6
            </span>

            <span>
              {Math.round(
                ((step + 1) / 6) * 100
              )}%
            </span>

          </div>

          <div className="progress-track">

            <motion.div
              className="progress-fill"
              animate={{
                width: `${((step + 1) / 6) * 100}%`,
              }}
            />

          </div>

          <div className="step-labels">

            {stepTitles.map((title, index) => (
              <span
                key={title}
                className={
                  index <= step ? "active" : ""
                }
              >
                {title}
              </span>
            ))}

          </div>

        </div>

        <section className="onboarding-card">

          <AnimatePresence mode="wait">

            <motion.div
              key={step}
              initial={{
                opacity: 0,
                x: 20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: -20,
              }}
              transition={{
                duration: 0.25,
              }}
            >

              {/* STEP 1: WELCOME */}

              {step === 0 && (

                <div className="onboarding-welcome">

                  <div className="welcome-orbit">
                    <Sparkles size={55} />
                  </div>

                  <span className="small-tag">
                    A NEW ADVENTURE BEGINS
                  </span>

                  <h1>
                    Welcome,{" "}
                    <span className="gradient-text">
                      {user?.fullName}!
                    </span>
                  </h1>

                  <p>
                    Let's create a universe
                    that reflects who you are,
                    what you love and what you
                    want to experience.
                  </p>

                  <div className="welcome-worlds">

                    {worlds.map((world) => {
                      const Icon = world.icon;

                      return (
                        <div
                          key={world.value}
                          style={{
                            color: world.color,
                          }}
                        >
                          <Icon size={26} />
                        </div>
                      );
                    })}

                  </div>

                  <p className="muted-text">
                    It only takes a few moments.
                  </p>

                </div>

              )}

              {/* STEP 2: ABOUT YOU */}

              {step === 1 && (

                <div>

                  <span className="small-tag">
                    YOUR STORY
                  </span>

                  <h1>Where are you exploring from?</h1>

                  <p className="step-description">
                    Help us personalize your
                    cultural experiences.
                  </p>

                  <div className="onboarding-fields">

                    <div className="form-group">

                      <label htmlFor="country">
                        Country
                      </label>

                      <select
                        id="country"
                        value={form.country}
                        onChange={(event) =>
                          updateField(
                            "country",
                            event.target.value
                          )
                        }
                      >

                        <option value="">
                          Select your country
                        </option>

                        {countries.map((country) => (
                          <option
                            key={country}
                            value={country}
                          >
                            {country}
                          </option>
                        ))}

                      </select>

                    </div>

                    <div className="form-group">

                      <label htmlFor="language">
                        Preferred language
                      </label>

                      <select
                        id="language"
                        value={form.language}
                        onChange={(event) =>
                          updateField(
                            "language",
                            event.target.value
                          )
                        }
                      >

                        {languages.map((language) => (
                          <option
                            key={language}
                            value={language}
                          >
                            {language}
                          </option>
                        ))}

                      </select>

                    </div>

                    <div className="form-group">

                      <label htmlFor="bio">
                        Tell us about yourself
                        (optional)
                      </label>

                      <textarea
                        id="bio"
                        rows={4}
                        maxLength={250}
                        value={form.bio}
                        placeholder="What makes you curious about the world?"
                        onChange={(event) =>
                          updateField(
                            "bio",
                            event.target.value
                          )
                        }
                      />

                      <span className="character-count">
                        {form.bio.length}/250
                      </span>

                    </div>

                  </div>

                </div>

              )}

              {/* STEP 3: INTERESTS */}

              {step === 2 && (

                <div>

                  <span className="small-tag">
                    DISCOVER YOUR PASSIONS
                  </span>

                  <h1>
                    What sparks your curiosity?
                  </h1>

                  <p className="step-description">
                    Choose the things you love.
                    We'll use them to personalize
                    your WonderVerse experience.
                  </p>

                  {loading && (
                    <div className="onboarding-loading">
                      <LoaderCircle
                        className="spin"
                        size={30}
                      />
                      Loading interests...
                    </div>
                  )}

                  {loadError && (
                    <div>
                      <p className="field-error">
                        {loadError}
                      </p>

                      <button
                        className="secondary-button"
                        onClick={loadInterests}
                      >
                        Retry
                      </button>
                    </div>
                  )}

                  {!loading && !loadError && (

                    <div className="interest-grid">

                      {interests.map((interest) => {

                        const selected =
                          form.interestIds.includes(
                            interest.id
                          );

                        return (
                          <button
                            key={interest.id}
                            type="button"
                            aria-pressed={selected}
                            className={`interest-chip ${
                              selected
                                ? "selected"
                                : ""
                            }`}
                            onClick={() =>
                              toggleSelection(
                                "interestIds",
                                interest.id
                              )
                            }
                          >

                            {selected && (
                              <Check size={16} />
                            )}

                            {interest.name}

                          </button>
                        );

                      })}

                    </div>

                  )}

                  <p className="selection-count">
                    {form.interestIds.length}
                    {" "}interests selected
                  </p>

                </div>

              )}

              {/* STEP 4: EXPERIENCE WORLDS */}

              {step === 3 && (

                <div>

                  <span className="small-tag">
                    YOUR PERSONAL UNIVERSE
                  </span>

                  <h1>
                    Choose your favourite worlds
                  </h1>

                  <p className="step-description">
                    Select the experiences
                    you want to discover first.
                    You can explore all six worlds
                    at any time.
                  </p>

                  <div className="onboarding-world-grid">

                    {worlds.map((world) => {

                      const Icon = world.icon;

                      const selected =
                        form.preferredWorlds.includes(
                          world.value
                        );

                      return (

                        <motion.button
                          key={world.value}
                          type="button"
                          aria-pressed={selected}
                          whileHover={{ y: -3 }}
                          className={`onboarding-world ${
                            selected
                              ? "selected"
                              : ""
                          }`}
                          style={{
                            "--world-color":
                              world.color,
                          }}
                          onClick={() =>
                            toggleSelection(
                              "preferredWorlds",
                              world.value
                            )
                          }
                        >

                          {selected && (
                            <Check
                              size={18}
                              className="world-check"
                            />
                          )}

                          <Icon size={32} />

                          <h3>{world.name}</h3>

                          <p>
                            {world.description}
                          </p>

                        </motion.button>

                      );

                    })}

                  </div>

                </div>

              )}

              {/* STEP 5: ADVENTURE PREFERENCES */}

              {step === 4 && (

                <div>

                  <span className="small-tag">
                    EXPERIENCE LIFE
                  </span>

                  <h1>
                    What kind of adventurer are you?
                  </h1>

                  <p className="step-description">
                    Choose activities that fit
                    your lifestyle and available time.
                  </p>

                  <h3>Where do you prefer exploring?</h3>

                  <div className="adventure-options">

                    {adventureOptions.map((option) => {

                      const Icon = option.icon;

                      const selected =
                        form.adventurePreference
                        === option.value;

                      return (
                        <button
                          key={option.value}
                          type="button"
                          aria-pressed={selected}
                          className={`adventure-option ${
                            selected
                              ? "selected"
                              : ""
                          }`}
                          onClick={() =>
                            updateField(
                              "adventurePreference",
                              option.value
                            )
                          }
                        >

                          <Icon size={30} />

                          <span>{option.name}</span>

                        </button>
                      );

                    })}

                  </div>

                  <h3 className="duration-heading">
                    How much time do you have?
                  </h3>

                  <div className="duration-options">

                    {durations.map((duration) => (

                      <button
                        key={duration}
                        type="button"
                        aria-pressed={
                          form.adventureMinutes
                          === duration
                        }
                        className={`duration-option ${
                          form.adventureMinutes
                            === duration
                            ? "selected"
                            : ""
                        }`}
                        onClick={() =>
                          updateField(
                            "adventureMinutes",
                            duration
                          )
                        }
                      >

                        <Clock size={18} />

                        {duration} min

                      </button>

                    ))}

                  </div>

                </div>

              )}

              {/* STEP 6: SUMMARY */}

              {step === 5 && (

                <div className="onboarding-summary">

                  <div className="welcome-orbit">
                    <Sparkles size={45} />
                  </div>

                  <span className="small-tag">
                    READY TO EXPLORE
                  </span>

                  <h1>
                    Your universe awaits!
                  </h1>

                  <p className="step-description">
                    Your preferences are ready.
                    Let's begin your WonderVerse
                    journey.
                  </p>

                  <div className="summary-details">

                    <div>
                      <span>Country</span>
                      <strong>{form.country}</strong>
                    </div>

                    <div>
                      <span>Language</span>
                      <strong>{form.language}</strong>
                    </div>

                    <div>
                      <span>Interests</span>
                      <strong>
                        {selectedInterests
                          .map((item) => item.name)
                          .join(", ")}
                      </strong>
                    </div>

                    <div>
                      <span>Favourite worlds</span>
                      <strong>
                        {form.preferredWorlds
                          .map((value) =>
                            worlds.find(
                              (world) =>
                                world.value === value
                            )?.name
                          )
                          .join(", ")}
                      </strong>
                    </div>

                    <div>
                      <span>Adventure style</span>
                      <strong>
                        {form.adventurePreference}
                      </strong>
                    </div>

                    <div>
                      <span>Available time</span>
                      <strong>
                        {form.adventureMinutes}
                        {" "}minutes
                      </strong>
                    </div>

                  </div>

                </div>

              )}

            </motion.div>

          </AnimatePresence>

          <div className="onboarding-actions">

            {step > 0 && (

              <button
                className="secondary-button"
                onClick={previousStep}
                disabled={saving}
              >
                <ArrowLeft size={18} />
                Back
              </button>

            )}

            {step < 5 ? (

              <button
                className="primary-button"
                onClick={nextStep}
                disabled={
                  step === 2 &&
                  (loading || Boolean(loadError))
                }
              >

                {step === 0
                  ? "Let's begin"
                  : "Continue"}

                <ArrowRight size={18} />

              </button>

            ) : (

              <button
                className="primary-button"
                onClick={handleComplete}
                disabled={saving}
              >

                {saving ? (
                  <>
                    <LoaderCircle
                      size={18}
                      className="spin"
                    />
                    Creating your universe...
                  </>
                ) : (
                  <>
                    Enter WonderVerse
                    <Sparkles size={18} />
                  </>
                )}

              </button>

            )}

          </div>

        </section>

        <p className="onboarding-footer">
          Discover. Experience. Connect.
        </p>

      </div>

    </main>
  );
}