import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { motion } from "framer-motion";

import {
  Brain,
  Trophy,
  Zap,
  Clock,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  CircleHelp,
  LoaderCircle,
  History,
  RotateCcw,
  Sparkles,
} from "lucide-react";

import toast from "react-hot-toast";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import RightSidebar from "../components/dashboard/RightSidebar";

import { useAuth } from "../context/AuthContext";

import { topicCategories } from "./CuriosityWorld";

import {
  getQuizQuestions,
  submitQuiz,
  getQuizHistory,
} from "../api/quizApi";

import "../styles/quiz.css";

export default function KnowledgeQuiz() {

  const { refreshUser } = useAuth();

  const [stage, setStage] = useState("HOME");

  const [category, setCategory] = useState("");

  const [questions, setQuestions] = useState([]);

  const [answers, setAnswers] = useState({});

  const [index, setIndex] = useState(0);

  const [result, setResult] = useState(null);

  const [history, setHistory] = useState([]);

  const [historyLoading, setHistoryLoading] =
    useState(true);

  const [historyError, setHistoryError] =
    useState(false);

  const [busy, setBusy] = useState(false);

  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {

    let active = true;

    setHistoryLoading(true);

    setHistoryError(false);

    getQuizHistory()

      .then(data => {

        if (active) {
          setHistory(data);
        }
      })

      .catch(() => {

        if (active) {
          setHistoryError(true);
        }
      })

      .finally(() => {

        if (active) {
          setHistoryLoading(false);
        }
      });

    return () => {
      active = false;
    };

  }, [reloadKey]);

  const totalXp = history.reduce(

    (total, attempt) => total + attempt.xpEarned,

    0
  );

  const bestScore = value => {

    return Math.max(

      0,

      ...history

        .filter(item => item.category === value)

        .map(item => item.score)
    );
  };

  const startQuiz = async value => {

    if (busy) return;

    setBusy(true);

    try {

      const data = await getQuizQuestions(value);

      if (data.length !== 5) {

        throw new Error("Incomplete quiz");
      }

      setCategory(value);

      setQuestions(data);

      setAnswers({});

      setIndex(0);

      setResult(null);

      setStage("QUIZ");

      window.scrollTo(0, 0);

    } catch (error) {

      toast.error(

        error.response?.data?.message ||

        "Unable to start quiz."
      );

    } finally {

      setBusy(false);
    }
  };

  const selectAnswer = option => {

    if (busy) return;

    const question = questions[index];

    setAnswers(previous => ({

      ...previous,

      [question.id]: option,

    }));
  };

  const handleSubmit = async () => {

    if (busy) return;

    if (
      questions.some(
        question => !answers[question.id]
      )
    ) {

      toast.error("Please answer every question.");

      return;
    }

    setBusy(true);

    try {

      const data = await submitQuiz(
        category,
        answers
      );

      setResult(data);

      setStage("RESULT");

      setReloadKey(value => value + 1);

      window.scrollTo(0, 0);

      if (data.xpEarned > 0) {

        toast.success(
          `Amazing! You earned ${data.xpEarned} XP!`
        );

      } else {

        toast.success("Challenge completed!");
      }

      try {

        await refreshUser();

      } catch {

        toast.error(
          "Quiz saved. Refresh the page to update XP."
        );
      }

    } catch (error) {

      toast.error(

        error.response?.data?.message ||

        "Unable to submit quiz."
      );

    } finally {

      setBusy(false);
    }
  };

  const exitQuiz = () => {

    if (busy) return;

    if (

      stage === "QUIZ" &&

      !window.confirm(
        "Leave this quiz? Your current answers will be lost."
      )
    ) {

      return;
    }

    setStage("HOME");

    setQuestions([]);

    setAnswers({});

    setResult(null);

    setIndex(0);
  };

  const currentQuestion = questions[index];

  const currentCategory = topicCategories[category];

  const formatDate = value => {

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

          <main className="wv-feed quiz-page">

            {stage === "HOME" ? (

              <Link
                to="/curiosity"
                className="quiz-back"
              >

                <ArrowLeft size={17} />

                Back to Curiosity World

              </Link>

            ) : (

              <button
                className="quiz-back"
                disabled={busy}
                onClick={exitQuiz}
              >

                <ArrowLeft size={17} />

                Back to Challenges

              </button>

            )}

            {/* QUIZ HOME */}

            {stage === "HOME" && (

              <>

                <motion.section
                  className="quiz-hero"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                >

                  <div>

                    <span className="quiz-eyebrow">

                      LEARN. CHALLENGE. GROW.

                    </span>

                    <h1>Knowledge Challenge</h1>

                    <p>

                      Put your curiosity to the test,
                      discover what you know and earn
                      experience points.

                    </p>

                  </div>

                  <Trophy
                    className="quiz-hero-icon"
                    size={90}
                    strokeWidth={1.2}
                  />

                </motion.section>

                {!historyLoading && !historyError && (

                  <div className="quiz-stats">

                    <div>

                      <CircleHelp size={23} />

                      <strong>{history.length}</strong>

                      <span>Quiz Attempts</span>

                    </div>

                    <div>

                      <Zap size={23} />

                      <strong>{totalXp}</strong>

                      <span>Quiz XP</span>

                    </div>

                    <div>

                      <Trophy size={23} />

                      <strong>

                        {Object.keys(topicCategories)
                          .filter(value =>
                            bestScore(value) === 5
                          ).length}

                      </strong>

                      <span>Perfect Categories</span>

                    </div>

                  </div>

                )}

                <section className="wv-panel quiz-rules">

                  <h2>

                    <Sparkles size={22} />

                    How It Works

                  </h2>

                  <p>5 questions in every challenge.</p>

                  <p>Earn 10 XP per correct answer.</p>

                  <p>

                    Retake quizzes anytime. Additional XP
                    is awarded only when you improve your
                    previous best score.

                  </p>

                </section>

                <section>

                  <div className="quiz-section-heading">

                    <h2>Choose Your Challenge</h2>

                    <p>

                      What would you like to test today?

                    </p>

                  </div>

                  <div className="quiz-category-grid">

                    {Object.entries(topicCategories)

                      .map(([value, item]) => {

                        const Icon = item.icon || Brain;

                        const best = bestScore(value);

                        return (

                          <article
                            key={value}
                            className="quiz-category-card"
                            style={{
                              "--quiz-color": item.color,
                            }}
                          >

                            <div className="quiz-category-icon">

                              <Icon size={38} />

                            </div>

                            <h3>{item.name} Challenge</h3>

                            <p>

                              5 questions · Maximum 50 XP

                            </p>

                            {!historyLoading &&
                              !historyError && (

                                <>

                                  <small>

                                    Best score: {best}/5

                                  </small>

                                  <div className="quiz-progress">

                                    <div
                                      style={{
                                        width: `${best * 20}%`,
                                      }}
                                    />

                                  </div>

                                </>

                              )}

                            <button
                              className="quiz-primary"
                              disabled={busy}
                              onClick={() =>
                                startQuiz(value)
                              }
                            >

                              {busy ? (

                                <LoaderCircle
                                  className="spin"
                                  size={17}
                                />

                              ) : (

                                <ArrowRight size={17} />

                              )}

                              Start Challenge

                            </button>

                          </article>
                        );
                      })}

                  </div>

                </section>

                {/* QUIZ HISTORY */}

                <section className="wv-panel">

                  <div className="quiz-section-heading">

                    <h2>

                      <History size={23} />

                      Your Quiz History

                    </h2>

                  </div>

                  {historyLoading ? (

                    <div className="quiz-empty">

                      <LoaderCircle className="spin" />

                      Loading history...

                    </div>

                  ) : historyError ? (

                    <div className="quiz-empty">

                      Unable to load history.

                      <button
                        className="quiz-secondary"
                        onClick={() =>
                          setReloadKey(value => value + 1)
                        }
                      >

                        Retry

                      </button>

                    </div>

                  ) : history.length === 0 ? (

                    <div className="quiz-empty">

                      <History size={35} />

                      Complete your first quiz to
                      begin your learning history.

                    </div>

                  ) : (

                    <div className="quiz-history">

                      {history.map(attempt => (

                        <div
                          key={attempt.attemptId}
                          className="quiz-history-row"
                        >

                          <div className="quiz-history-icon">

                            <Trophy size={22} />

                          </div>

                          <div className="quiz-history-info">

                            <strong>

                              {topicCategories[
                                attempt.category
                              ]?.name || attempt.category}

                              {" Challenge"}

                            </strong>

                            <small>

                              {formatDate(
                                attempt.attemptedAt
                              )}

                            </small>

                          </div>

                          <strong>

                            {attempt.score}/
                            {attempt.totalQuestions}

                          </strong>

                          <span className="quiz-xp">

                            +{attempt.xpEarned} XP

                          </span>

                        </div>

                      ))}

                    </div>

                  )}

                </section>

              </>

            )}

            {/* ACTIVE QUIZ */}

            {stage === "QUIZ" && currentQuestion && (

              <section className="wv-panel quiz-active">

                <div className="quiz-active-header">

                  <span className="quiz-eyebrow">

                    {currentCategory?.name || category}
                    {" Challenge"}

                  </span>

                  <span>

                    <Clock size={15} />

                    {index + 1}/{questions.length}

                  </span>

                </div>

                <div className="quiz-progress">

                  <div
                    style={{
                      width:
                        `${(index + 1) /
                          questions.length * 100}%`,
                    }}
                  />

                </div>

                <div className="quiz-question-navigation">

                  {questions.map((question, position) => (

                    <button
                      key={question.id}
                      disabled={busy}
                      className={`
                        ${position === index
                          ? "current"
                          : ""}
                        ${answers[question.id]
                          ? "answered"
                          : ""}
                      `}
                      onClick={() => setIndex(position)}
                    >

                      {position + 1}

                    </button>

                  ))}

                </div>

                <motion.div
                  key={currentQuestion.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                >

                  <h2 className="quiz-question">

                    {currentQuestion.question}

                  </h2>

                  <div className="quiz-options">

                    {["A", "B", "C", "D"].map(option => (

                      <button
                        key={option}
                        disabled={busy}
                        aria-pressed={
                          answers[currentQuestion.id]
                            === option
                        }
                        className={`quiz-option ${
                          answers[currentQuestion.id]
                            === option
                            ? "selected"
                            : ""
                        }`}
                        onClick={() =>
                          selectAnswer(option)
                        }
                      >

                        <span className="quiz-option-letter">

                          {option}

                        </span>

                        <span>

                          {currentQuestion.options[option]}

                        </span>

                        {answers[currentQuestion.id]
                          === option && (

                            <CheckCircle2 size={20} />

                          )}

                      </button>

                    ))}

                  </div>

                </motion.div>

                <div className="quiz-navigation">

                  <button
                    className="quiz-secondary"
                    disabled={index === 0 || busy}
                    onClick={() =>
                      setIndex(value => value - 1)
                    }
                  >

                    <ArrowLeft size={17} />

                    Previous

                  </button>

                  {index < questions.length - 1 ? (

                    <button
                      className="quiz-primary"
                      disabled={
                        !answers[currentQuestion.id] ||
                        busy
                      }
                      onClick={() =>
                        setIndex(value => value + 1)
                      }
                    >

                      Next Question

                      <ArrowRight size={17} />

                    </button>

                  ) : (

                    <button
                      className="quiz-primary"
                      disabled={
                        busy ||
                        Object.keys(answers).length
                          !== questions.length
                      }
                      onClick={handleSubmit}
                    >

                      {busy ? (

                        <LoaderCircle
                          className="spin"
                          size={17}
                        />

                      ) : (

                        <CheckCircle2 size={17} />

                      )}

                      {busy
                        ? "Submitting..."
                        : "Submit Quiz"}

                    </button>

                  )}

                </div>

                <p className="quiz-answer-count">

                  {Object.keys(answers).length} of
                  {" "}{questions.length} questions answered

                </p>

              </section>

            )}

            {/* QUIZ RESULTS */}

            {stage === "RESULT" && result && (

              <>

                <motion.section
                  className="quiz-result"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                >

                  <Trophy
                    size={60}
                    color="#FBBF24"
                  />

                  <span className="quiz-eyebrow">

                    CHALLENGE COMPLETED

                  </span>

                  <h1>

                    {result.percentage === 100
                      ? "Perfect Score!"
                      : result.percentage >= 60
                        ? "Great Discovery!"
                        : "Keep Exploring!"}

                  </h1>

                  <div
                    className="quiz-score-ring"
                    style={{
                      "--score":
                        `${result.percentage}%`,
                    }}
                  >

                    <div>

                      <strong>

                        {result.percentage}%

                      </strong>

                      <span>

                        {result.score}/
                        {result.totalQuestions} correct

                      </span>

                    </div>

                  </div>

                  <div className="quiz-reward">

                    <Zap size={26} />

                    +{result.xpEarned} XP

                  </div>

                  <p>

                    {result.xpEarned > 0

                      ? "Your new XP has been added to your explorer profile."

                      : "You have already earned the XP for this score. Keep learning and improve your best score."}

                  </p>

                  <div className="quiz-result-actions">

                    <button
                      className="quiz-primary"
                      disabled={busy}
                      onClick={() =>
                        startQuiz(category)
                      }
                    >

                      <RotateCcw size={17} />

                      Try Again

                    </button>

                    <Link
                      to="/passport"
                      className="quiz-secondary"
                    >

                      View Life Passport

                    </Link>

                  </div>

                </motion.section>

                <section className="wv-panel">

                  <div className="quiz-section-heading">

                    <h2>Review Your Answers</h2>

                    <p>Learn from every question.</p>

                  </div>

                  <div className="quiz-review-list">

                    {result.review.map((item, position) => (

                      <article
                        key={item.questionId}
                        className={`quiz-review ${
                          item.correct
                            ? "correct"
                            : "incorrect"
                        }`}
                      >

                        <div className="quiz-review-heading">

                          {item.correct ? (

                            <CheckCircle2 size={23} />

                          ) : (

                            <XCircle size={23} />

                          )}

                          <strong>

                            {position + 1}.
                            {" "}{item.question}

                          </strong>

                        </div>

                        <p>

                          Your answer: {item.selectedOption}

                        </p>

                        <p>

                          Correct answer:
                          {" "}{item.correctOption}.
                          {" "}{item.correctAnswer}

                        </p>

                        <div className="quiz-explanation">

                          {item.explanation}

                        </div>

                      </article>

                    ))}

                  </div>

                </section>

              </>

            )}

          </main>

          <RightSidebar />

        </div>

      </div>

    </div>
  );
}