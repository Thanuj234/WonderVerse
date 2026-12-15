import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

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
  Sun,
  Moon,
  Play,
  Check,
  Clock,
  Flame,
  MapPin,
  Layers,
  Award,
  Quote,
  BookOpen,
  Menu,
  X,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import {
  useTheme,
  toggleTheme,
} from "../utils/theme";

import "../styles/landing.css";


// ========================================
// SIX EXPERIENCE WORLDS
// ========================================

const worlds = [
  {
    name: "Explore World",
    icon: Globe,
    color: "var(--explore-color)",
    tagline: "Cultures, places and everyday lives",
    description:
      "Wander through countries, festivals, food and the small rituals that make a place feel real.",
    route: "/explore",
  },
  {
    name: "Adventure World",
    icon: Compass,
    color: "var(--adventure-color)",
    tagline: "Real-life quests worth stepping outside for",
    description:
      "Discover a quest that fits your time, mood and preferences, then actually go and do it.",
    route: "/adventure",
  },
  {
    name: "Curiosity World",
    icon: Brain,
    color: "var(--curiosity-color)",
    tagline: "Follow one question into a thousand",
    description:
      "An explorable knowledge universe where every answer opens two new doors.",
    route: "/curiosity",
  },
  {
    name: "Joy World",
    icon: Smile,
    color: "var(--joy-color)",
    tagline: "Play, puzzle and laugh a little",
    description:
      "Mood boosters, memory games, daily challenges and moments of gratitude.",
    route: "/joy",
  },
  {
    name: "Connect World",
    icon: Users,
    color: "var(--connect-color)",
    tagline: "People who share your kind of curious",
    description:
      "Meet travellers, makers and learners through shared interests and meaningful conversations.",
    route: "/connect",
  },
  {
    name: "Creative World",
    icon: Palette,
    color: "var(--creative-color)",
    tagline: "Make something and share it",
    description:
      "Photography, art, stories and ideas. Complete creative challenges and share your imagination.",
    route: "/creative",
  },
];


// ========================================
// EXPERIENCE LOOP
// ========================================

const experienceLoop = [
  {
    title: "Discover",
    description:
      "A story from a country you have never set foot in.",
    route: "/explore",
  },
  {
    title: "Learn",
    description:
      "Follow the thread into the science, history and people behind it.",
    route: "/curiosity",
  },
  {
    title: "Experience",
    description:
      "Take on a real-world quest you can finish this afternoon.",
    route: "/adventure",
  },
  {
    title: "Connect",
    description:
      "Meet someone who shares your interests and curiosity.",
    route: "/connect",
  },
  {
    title: "Share",
    description:
      "Post the photo, the reflection or the thing you made.",
    route: "/home",
  },
  {
    title: "Preserve",
    description:
      "Collect your experiences and achievements in your Life Passport.",
    route: "/passport",
  },
];


// ========================================
// SAMPLE GLOBAL STORIES
// ========================================

const stories = [
  {
    country: "Japan",
    flag: "🇯🇵",
    image: "/images/landing/japan.jpg",
    title: "The 4am fish market ritual in Kanazawa",
    author: "Yuki Tanaka",
    route: "/explore/JP",
  },
  {
    country: "Italy",
    flag: "🇮🇹",
    image: "/images/landing/italy.jpg",
    title: "Why every village has a different tomato",
    author: "Sofia Bianchi",
    route: "/explore/IT",
  },
  {
    country: "Brazil",
    flag: "🇧🇷",
    image: "/images/landing/brazil.jpg",
    title: "Learning to hear the samba before the drums",
    author: "Lucas Almeida",
    route: "/explore/BR",
  },
];


// ========================================
// SAMPLE ADVENTURES
// ========================================

const adventures = [
  {
    title: "Golden Hour Geometry",
    description:
      "Photograph the same street corner at two different light angles. Notice what changes.",
    duration: 30,
    difficulty: "Easy",
    xp: 80,
  },
  {
    title: "A Language You Don't Speak",
    description:
      "Learn five words in a language from a country you have never visited.",
    duration: 15,
    difficulty: "Easy",
    xp: 45,
  },
  {
    title: "The Kindness Errand",
    description:
      "Write a short note to someone who helped you this year and deliver it in person.",
    duration: 60,
    difficulty: "Medium",
    xp: 110,
  },
];


// ========================================
// PRODUCT BENEFITS
// ========================================

const benefits = [
  {
    icon: Layers,
    title: "A feed that ends somewhere",
    description:
      "Discover countries, questions and quests beyond ordinary scrolling.",
  },
  {
    icon: Brain,
    title: "Curiosity with a map",
    description:
      "Explore a connected knowledge universe instead of disconnected facts.",
  },
  {
    icon: Users,
    title: "People, not follower counts",
    description:
      "Discover meaningful connections through the interests you actually share.",
  },
  {
    icon: Award,
    title: "Proof of a life lived",
    description:
      "Your Life Passport collects cultures, quests and achievements into one story.",
  },
];


// ========================================
// REUSABLE ANIMATED SECTION
// ========================================

function Reveal({ children, className = "", id }) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.08,
      }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.section>
  );
}


// ========================================
// PLANET LOGO
// ========================================

function PlanetLogo({ large = false }) {
  return (
    <svg
      className={large ? "lp-planet-large" : "lp-planet-logo"}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="50"
        cy="50"
        r="25"
        fill="#7c3aed"
        opacity=".85"
      />

      <circle
        cx="43"
        cy="43"
        r="21"
        fill="#38bdf8"
        opacity=".40"
      />

      <ellipse
        cx="50"
        cy="50"
        rx="44"
        ry="15"
        transform="rotate(-32 50 50)"
        stroke="#2dd4bf"
        strokeWidth="3"
      />

      <ellipse
        cx="50"
        cy="50"
        rx="41"
        ry="13"
        transform="rotate(42 50 50)"
        stroke="#a78bfa"
        strokeWidth="2"
        opacity=".8"
      />

      <circle
        cx="84"
        cy="25"
        r="5"
        fill="#fbbf24"
      />
    </svg>
  );
}


function LandingBrand() {
  return (
    <Link to="/" className="lp-brand">
      <PlanetLogo />

      <span>
        Wonder<span className="gradient-text">Verse</span>
      </span>
    </Link>
  );
}


// ========================================
// IMAGE WITH FALLBACK
// ========================================

function StoryImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="lp-image-fallback"
        role="img"
        aria-label={alt}
      >
        <Globe size={45} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}


// ========================================
// PASSPORT PREVIEW
// ========================================

function PassportPreview() {
  return (
    <div className="lp-passport-card">

      <div className="lp-passport-top">

        <div>
          <small className="lp-passport-label">
            WONDERVERSE · LIFE PASSPORT
          </small>

          <h3>Thanuj</h3>

          <p>
            India · Level 7 Master Explorer
          </p>
        </div>

        <PlanetLogo />

      </div>

      <div className="lp-passport-xp">

        <span>680 XP</span>

        <span>700 XP to Level 8</span>

      </div>

      <div className="lp-passport-progress">

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "80%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
        />

      </div>

      <div className="lp-passport-stats">

        {[
          ["8", "Cultures"],
          ["14", "Quests"],
          ["23", "Topics"],
          ["6", "Works"],
        ].map(([value, label]) => (
          <div key={label}>
            <strong>{value}</strong>
            <small>{label}</small>
          </div>
        ))}

      </div>

      <div className="lp-passport-badges">

        {[Globe, Compass, Brain, Palette, Users].map(
          (Icon, index) => (
            <div key={index}>
              <Icon size={19} />
            </div>
          )
        )}

        <div>+3</div>

      </div>

      <small className="lp-preview-label">
        Illustrative passport preview
      </small>

    </div>
  );
}


// ========================================
// MAIN LANDING PAGE
// ========================================

export default function Landing() {
  const { user } = useAuth();

  const theme = useTheme();

  const [activeStep, setActiveStep] = useState(0);

  const [mobileMenu, setMobileMenu] = useState(false);

  const [demoMode, setDemoMode] = useState(false);

  const [demoWorld, setDemoWorld] = useState(0);

  const destination = user
    ? user.onboardingCompleted
      ? "/home"
      : "/onboarding"
    : "/register";

  const worldDestination = route =>
    user
      ? user.onboardingCompleted
        ? route
        : "/onboarding"
      : "/login";

  const openDemo = () => {
    setDemoMode(true);
    setDemoWorld(0);
  };

  useEffect(() => {
    if (!demoMode) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKey = event => {
      if (event.key === "Escape") {
        setDemoMode(false);
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKey
      );
    };
  }, [demoMode]);

  const DemoIcon = worlds[demoWorld].icon;

  return (

    <div className="lp-page">

      {/* ================================
          NAVIGATION
      ================================= */}

      <header className="lp-header">

        <nav className="lp-container lp-nav">

          <LandingBrand />

          <div
            className={`lp-nav-links ${
              mobileMenu ? "open" : ""
            }`}
          >

            <a
              href="#worlds"
              onClick={() => setMobileMenu(false)}
            >
              Worlds
            </a>

            <a
              href="#loop"
              onClick={() => setMobileMenu(false)}
            >
              Experience loop
            </a>

            <a
              href="#passport"
              onClick={() => setMobileMenu(false)}
            >
              Life Passport
            </a>

            <a
              href="#stories"
              onClick={() => setMobileMenu(false)}
            >
              Stories
            </a>

          </div>

          <div className="lp-nav-actions">

            <button
              className="lp-theme-button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {theme === "dark"
                ? <Sun size={19} />
                : <Moon size={19} />}
            </button>

            {!user && (
              <Link
                to="/login"
                className="lp-sign-in"
              >
                Sign in
              </Link>
            )}

            <Link
              to={destination}
              className="lp-button lp-button-gradient"
            >
              {user
                ? "Continue journey"
                : "Get started"}
            </Link>

            <button
              className="lp-menu-button"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenu}
              onClick={() =>
                setMobileMenu(value => !value)
              }
            >
              {mobileMenu
                ? <X size={22} />
                : <Menu size={22} />}
            </button>

          </div>

        </nav>

      </header>


      <main>

        {/* ================================
            HERO SECTION
        ================================= */}

        <section className="lp-container lp-hero">

          <motion.div
            className="lp-hero-content"
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >

            <div className="lp-hero-tag">
              <Sparkles size={15} />

              An experience network, not another feed
            </div>

            <h1>
              The world is bigger
              <br />
              than{" "}
              <span className="gradient-text">
                your feed.
              </span>
            </h1>

            <p className="lp-hero-description">
              Explore new cultures, discover fascinating
              knowledge, experience real-life adventures
              and connect with people who share your
              curiosity.
            </p>

            <div className="lp-hero-actions">

              <Link
                to={destination}
                className="lp-button lp-button-main"
              >
                {user ? "Continue Journey" : "Get Started"}

                <ArrowRight size={18} />
              </Link>

              <a
                href="#worlds"
                className="lp-button lp-button-outline"
              >
                <Compass size={18} />

                Explore WonderVerse
              </a>

              <button
                className="lp-demo-button"
                onClick={openDemo}
              >
                <Play size={17} />

                Try Demo
              </button>

            </div>

            <div className="lp-hero-promises">

              <span>
                <Check size={15} />
                No ads, no streak pressure
              </span>

              <span>
                <Check size={15} />
                XP only, never money
              </span>

              <span>
                <Check size={15} />
                Demo needs no sign-up
              </span>

            </div>

          </motion.div>


          {/* FLOATING HERO ILLUSTRATION */}

          <motion.div
            className="lp-hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
          >

            <div className="lp-orbit-ring lp-ring-one" />

            <div className="lp-orbit-ring lp-ring-two" />

            <div className="lp-orbit-ring lp-ring-three" />

            <div className="lp-central-planet">
              <PlanetLogo large />
            </div>

            <Link
              to={worldDestination("/explore/JP")}
              className="lp-floating-card lp-floating-japan"
            >

              <StoryImage
                src="/images/landing/japan.jpg"
                alt="Traditional Japanese street"
              />

              <div>

                <small>
                  🇯🇵 Japan · Explore World
                </small>

                <strong>
                  The 4am fish market ritual
                </strong>

              </div>

            </Link>

            <Link
              to={worldDestination(
                "/curiosity/time-dilation"
              )}
              className="lp-floating-card lp-floating-space"
            >

              <StoryImage
                src="/images/landing/space.jpg"
                alt="A colorful nebula in space"
              />

              <div>

                <small>
                  Curiosity · Space
                </small>

                <strong>
                  Why time moves differently in space
                </strong>

              </div>

            </Link>

            <Link
              to={worldDestination("/adventure")}
              className="lp-floating-quest"
            >

              <small>QUEST READY</small>

              <strong>
                Golden Hour Geometry · 30 min
              </strong>

            </Link>

          </motion.div>

        </section>


        {/* ================================
            SIX EXPERIENCE WORLDS
        ================================= */}

        <Reveal
          id="worlds"
          className="lp-container lp-section"
        >

          <div className="lp-section-heading">

            <div>

              <small className="lp-eyebrow">
                SIX EXPERIENCE WORLDS
              </small>

              <h2>
                One account. Six ways to wander.
              </h2>

            </div>

            <p>
              Each world changes the colour, the content
              and the tools in front of you, while your
              passport, friends and collections stay
              connected.
            </p>

          </div>

          <div className="lp-world-grid">

            {worlds.map(world => {

              const Icon = world.icon;

              return (

                <Link
                  key={world.name}
                  to={worldDestination(world.route)}
                  className="lp-world-card"
                  style={{
                    "--accent": world.color,
                  }}
                >

                  <div className="lp-world-icon">
                    <Icon size={23} />
                  </div>

                  <h3>{world.name}</h3>

                  <strong className="lp-world-tagline">
                    {world.tagline}
                  </strong>

                  <p>{world.description}</p>

                  <span className="lp-card-link">
                    Enter world
                    <ArrowRight size={15} />
                  </span>

                </Link>

              );
            })}

          </div>

        </Reveal>


        {/* ================================
            EXPERIENCE LOOP
        ================================= */}

        <Reveal
          id="loop"
          className="lp-container lp-section"
        >

          <div className="lp-loop-panel">

            <div className="lp-loop-content">

              <small className="lp-eyebrow lp-teal">
                THE EXPERIENCE LOOP
              </small>

              <h2>
                Discover → Learn →
                <br />
                Experience → Connect →
                <br />
                Share → Preserve
              </h2>

              <p>
                Nothing here is a dead end. Tap a step
                to see how one experience pulls you
                into the next.
              </p>

              <div className="lp-loop-tabs">

                {experienceLoop.map((step, index) => (

                  <button
                    key={step.title}
                    className={
                      activeStep === index
                        ? "active"
                        : ""
                    }
                    aria-pressed={activeStep === index}
                    onClick={() => setActiveStep(index)}
                  >
                    {step.title}
                  </button>

                ))}

              </div>

              <AnimatePresence mode="wait">

                <motion.div
                  key={activeStep}
                  className="lp-loop-detail"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >

                  <h3>
                    {experienceLoop[activeStep].title}
                  </h3>

                  <p>
                    {experienceLoop[activeStep].description}
                  </p>

                  <Link
                    to={worldDestination(
                      experienceLoop[activeStep].route
                    )}
                    className="lp-card-link"
                  >
                    Explore this experience

                    <ArrowRight size={15} />
                  </Link>

                </motion.div>

              </AnimatePresence>

            </div>

            <div className="lp-loop-grid">

              {experienceLoop.map((step, index) => (

                <button
                  key={step.title}
                  className={`lp-loop-card ${
                    activeStep === index ? "active" : ""
                  }`}
                  aria-pressed={activeStep === index}
                  onClick={() => setActiveStep(index)}
                >

                  <small>0{index + 1}</small>

                  <strong>{step.title}</strong>

                  <p>{step.description}</p>

                </button>

              ))}

            </div>

          </div>

        </Reveal>


        {/* ================================
            LIFE PASSPORT
        ================================= */}

        <Reveal
          id="passport"
          className="lp-container lp-section lp-passport-section"
        >

          <div>

            <small className="lp-eyebrow lp-gold">
              LIFE PASSPORT
            </small>

            <h2>
              A passport that fills up as you
              actually live.
            </h2>

            <p>
              Cultures explored, adventures completed,
              discoveries unlocked, creations published
              and people met. A record of your curious
              life.
            </p>

            <div className="lp-passport-features">

              <span>
                <Check size={18} />
                Non-monetary XP and explorer levels
              </span>

              <span>
                <Check size={18} />
                Achievement badges for your progress
              </span>

              <span>
                <Check size={18} />
                Your personal experience timeline
              </span>

            </div>

            <Link
              to={worldDestination("/passport")}
              className="lp-button lp-button-outline"
            >
              {user
                ? "View your passport"
                : "Open Life Passport"}

              <ArrowRight size={17} />
            </Link>

          </div>

          <PassportPreview />

        </Reveal>


        {/* ================================
            GLOBAL STORIES
        ================================= */}

        <Reveal
          id="stories"
          className="lp-container lp-section"
        >

          <div className="lp-section-heading">

            <div>

              <small className="lp-eyebrow">
                FROM AROUND THE WORLD
              </small>

              <h2>Sample global stories</h2>

            </div>

            <Link
              to={worldDestination("/explore")}
              className="lp-section-link"
            >
              Open Explore World
              <ArrowRight size={16} />
            </Link>

          </div>

          <div className="lp-story-grid">

            {stories.map(story => (

              <Link
                key={story.country}
                to={worldDestination(story.route)}
                className="lp-story-card"
              >

                <StoryImage
                  src={story.image}
                  alt={`${story.country} landscape`}
                />

                <div className="lp-story-content">

                  <small>
                    {story.flag} {story.country}
                  </small>

                  <h3>{story.title}</h3>

                  <p>
                    by {story.author} · Sample story
                  </p>

                </div>

              </Link>

            ))}

          </div>

        </Reveal>


        {/* ================================
            SAMPLE ADVENTURES
        ================================= */}

        <Reveal
          id="quests"
          className="lp-container lp-section"
        >

          <div className="lp-section-heading">

            <div>

              <small className="lp-eyebrow lp-teal">
                QUESTS FOR TODAY
              </small>

              <h2>
                Sample adventures you could finish tonight
              </h2>

            </div>

            <Link
              to={worldDestination("/adventure")}
              className="lp-section-link"
            >
              Open Adventure World
              <ArrowRight size={16} />
            </Link>

          </div>

          <div className="lp-quest-grid">

            {adventures.map(quest => (

              <Link
                key={quest.title}
                to={worldDestination("/adventure")}
                className="lp-quest-card"
              >

                <div className="lp-quest-top">

                  <span>
                    <Clock size={13} />
                    {quest.duration} min
                  </span>

                  <span>
                    <Flame size={13} />
                    {quest.difficulty}
                  </span>

                  <strong>+{quest.xp} XP</strong>

                </div>

                <h3>{quest.title}</h3>

                <p>{quest.description}</p>

                <small>
                  <MapPin size={13} />
                  Self-reported · Sample quest
                </small>

              </Link>

            ))}

          </div>

        </Reveal>


        {/* ================================
            PRODUCT BENEFITS
        ================================= */}

        <Reveal className="lp-container lp-section">

          <div className="lp-benefit-grid">

            {benefits.map(benefit => {

              const Icon = benefit.icon;

              return (

                <article
                  className="lp-benefit-card"
                  key={benefit.title}
                >

                  <div className="lp-benefit-icon">
                    <Icon size={23} />
                  </div>

                  <h3>{benefit.title}</h3>

                  <p>{benefit.description}</p>

                </article>

              );
            })}

          </div>

        </Reveal>


        {/* ================================
            FINAL CTA
        ================================= */}

        <Reveal className="lp-container lp-final-cta">

          <Quote size={31} />

          <h2>
            “I opened the app to scroll and ended up
            learning why GPS satellites need relativity,
            then photographed my street at sunset.
            That has never happened to me on a feed before.”
          </h2>

          <p>Thanuj · Illustrative demo account</p>

          <div className="lp-final-actions">

            <button
              className="lp-button lp-button-gradient"
              onClick={openDemo}
            >
              Try the demo
              <ArrowRight size={17} />
            </button>

            <Link
              to={destination}
              className="lp-button lp-button-outline"
            >
              {user
                ? "Continue my journey"
                : "Create my account"}
            </Link>

          </div>

        </Reveal>

      </main>


      {/* ================================
          FOOTER
      ================================= */}

      <footer className="lp-footer">

        <div className="lp-container">

          <div className="lp-footer-grid">

            <div>

              <LandingBrand />

              <p>
                Discover. Experience. Connect.
                An experience network built to make
                your life bigger instead of smaller.
              </p>

            </div>

            <div>

              <h4>WORLDS</h4>

              {worlds.map(world => (

                <Link
                  key={world.name}
                  to={worldDestination(world.route)}
                >
                  {world.name}
                </Link>

              ))}

            </div>

            <div>

              <h4>EXPLORE</h4>

              <Link to={worldDestination("/explore")}>
                Explore
              </Link>

              <Link to={worldDestination("/passport")}>
                Life Passport
              </Link>

              <Link to={worldDestination("/saved")}>
                Saved
              </Link>

              <Link to={worldDestination("/settings")}>
                Settings
              </Link>

            </div>

            <div>

              <h4>ACCOUNT</h4>

              {user ? (

                <>

                  <Link to="/profile">My Profile</Link>

                  <Link to={destination}>
                    Continue journey
                  </Link>

                </>

              ) : (

                <>

                  <Link to="/login">Sign in</Link>

                  <Link to="/register">
                    Create account
                  </Link>

                </>

              )}

              <Link to={worldDestination("/onboarding")}>
                Onboarding
              </Link>

              <button onClick={openDemo}>
                Try Demo
              </button>

            </div>

          </div>

          <div className="lp-footer-bottom">

            <span>
              © {new Date().getFullYear()} WonderVerse.
              Built for curious minds.
            </span>

            <span>
              XP is non-monetary.
              No purchases, no wagering.
            </span>

          </div>

        </div>

      </footer>


      {/* ================================
          PUBLIC DEMO PREVIEW
      ================================= */}

      <AnimatePresence>

        {demoMode && (

          <motion.div
            className="lp-demo-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDemoMode(false)}
          >

            <motion.section
              className="lp-demo-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="demo-title"
              initial={{ scale: 0.94, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 15 }}
              onClick={event => event.stopPropagation()}
            >

              <button
                className="lp-demo-close"
                aria-label="Close demo"
                autoFocus
                onClick={() => setDemoMode(false)}
              >
                <X size={22} />
              </button>

              <small className="lp-eyebrow">
                INTERACTIVE PRODUCT PREVIEW
              </small>

              <h2 id="demo-title">
                Welcome to WonderVerse
              </h2>

              <p>
                Explore the six worlds before creating
                your account.
              </p>

              <div className="lp-demo-worlds">

                {worlds.map((world, index) => {

                  const Icon = world.icon;

                  return (

                    <button
                      key={world.name}
                      className={
                        demoWorld === index
                          ? "active"
                          : ""
                      }
                      style={{
                        "--accent": world.color,
                      }}
                      aria-pressed={demoWorld === index}
                      onClick={() => setDemoWorld(index)}
                    >

                      <Icon size={23} />

                      {world.name.replace(" World", "")}

                    </button>

                  );
                })}

              </div>

              <AnimatePresence mode="wait">

                <motion.div
                  key={demoWorld}
                  className="lp-demo-preview"
                  style={{
                    "--accent": worlds[demoWorld].color,
                  }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >

                  <DemoIcon size={45} />

                  <h3>{worlds[demoWorld].name}</h3>

                  <strong>
                    {worlds[demoWorld].tagline}
                  </strong>

                  <p>
                    {worlds[demoWorld].description}
                  </p>

                </motion.div>

              </AnimatePresence>

              <Link
                to={
                  user
                    ? worldDestination(
                        worlds[demoWorld].route
                      )
                    : "/register"
                }
                className="lp-button lp-button-gradient"
                onClick={() => setDemoMode(false)}
              >

                {user
                  ? "Enter this world"
                  : "Start your own journey"}

                <ArrowRight size={18} />

              </Link>

              <small className="lp-preview-label">
                Read-only preview. No account data
                or XP is created.
              </small>

            </motion.section>

          </motion.div>

        )}

      </AnimatePresence>

    </div>

  );
}