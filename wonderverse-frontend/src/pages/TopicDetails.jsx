import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Brain, Clock, Lightbulb, ExternalLink, LoaderCircle, BookOpen, Sparkles, Network, CircleHelp } from "lucide-react";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import RightSidebar from "../components/dashboard/RightSidebar";
import JournalSaveButton from "../components/curiosity/JournalSaveButton";
import { topicCategories, KnowledgeCard } from "./CuriosityWorld";
import { getKnowledgeTopic, getRelatedTopics } from "../api/curiosityApi";
import "../styles/curiosity.css";
import "../styles/journal.css";

export default function TopicDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [topic, setTopic] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [relatedError, setRelatedError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    setTopic(null);
    setRelated([]);
    setRelatedError(false);
    window.scrollTo(0, 0);
    Promise.allSettled([getKnowledgeTopic(slug), getRelatedTopics(slug)])
      .then(([topicResult, relatedResult]) => {
        if (!active) return;
        if (topicResult.status === "fulfilled") setTopic(topicResult.value);
        else setError(topicResult.reason?.response?.data?.message || "Unable to load knowledge topic.");
        if (relatedResult.status === "fulfilled") setRelated(relatedResult.value);
        else setRelatedError(true);
        setLoading(false);
      });
    return () => { active = false; };
  }, [slug, reloadKey]);

  const category = topicCategories[topic?.category];
  const Icon = category?.icon || Brain;
  const color = category?.color || "#A78BFA";
  const retry = () => setReloadKey(value => value + 1);
  const features = [
    { path: "/curiosity/galaxy", icon: Network, color: "#A78BFA", title: "Knowledge Galaxy", description: "Explore connections between different knowledge topics.", action: "Explore Galaxy" },
    { path: "/curiosity/journal", icon: BookOpen, color: "#F472B6", title: "Curiosity Journal", description: "Revisit your saved discoveries and personal reflections.", action: "Open Journal" },
    { path: "/curiosity/quiz", icon: CircleHelp, color: "#FBBF24", title: "Knowledge Quiz", description: "Challenge yourself and earn experience points.", action: "Start Challenge" },
  ];

  return (
    <div className="wv-dashboard">
      <Sidebar selectedWorld="CURIOSITY" onSelectWorld={world => navigate(world ? `/home?world=${world}` : "/home")} />
      <div className="wv-main-layout">
        <Topbar />
        <div className="wv-dashboard-content">
          <main className="wv-feed curiosity-page">
            <Link to="/curiosity" className="curiosity-back-link"><ArrowLeft size={18} /> Back to Curiosity World</Link>
            {loading ? (
              <div className="wv-panel curiosity-state"><LoaderCircle className="spin" size={32} /> Loading discovery...</div>
            ) : error ? (
              <div className="wv-panel curiosity-state"><p>{error}</p><button className="curiosity-primary-button" onClick={retry}>Try Again</button></div>
            ) : topic && (
              <>
                <motion.section className="curiosity-detail-hero" style={{ "--topic-color": color }} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="curiosity-detail-icon"><Icon size={85} strokeWidth={1.1} /></div>
                  <span className="curiosity-category-label">{category?.name || topic.category}</span>
                  <h1>{topic.title}</h1><p>{topic.summary}</p>
                  <div className="curiosity-reading-time"><Clock size={16} /> {topic.readingMinutes} min read</div>
                </motion.section>
                <article className="wv-panel curiosity-article">
                  <h2><BookOpen size={23} /> Let's Understand</h2>
                  {(topic.content || "").trim().split(/\n\s*\n/).filter(p => p.trim()).map((p, index) => <p key={index}>{p.trim()}</p>)}
                </article>
                {topic.funFact && <section className="curiosity-fun-fact"><Lightbulb size={32} /><div><h3>Did You Know?</h3><p>{topic.funFact}</p></div></section>}
                {topic.sourceUrl && <section className="wv-panel curiosity-source"><h3>Explore Further</h3><p>Continue learning through this external educational resource.</p><a href={topic.sourceUrl} target="_blank" rel="noopener noreferrer" className="curiosity-primary-button">Visit Learning Resource <ExternalLink size={16} /></a></section>}
                <JournalSaveButton key={topic.id} topic={topic} />
                <section className="wv-panel curiosity-next">
                  <Sparkles color="#A78BFA" size={27} />
                  <h3>Keep Your Curiosity Alive</h3>
                  <p>Connect ideas, preserve your discoveries and continue exploring the wonderful world of knowledge.</p>
                  <div className="curiosity-feature-grid" style={{ marginTop: "20px" }}>
                    {features.map(({ path, icon: FeatureIcon, color, title, description, action }) => (
                      <Link key={path} to={path} className="curiosity-feature-card" style={{ textDecoration: "none", color: "inherit", borderColor: `${color}70`, background: `linear-gradient(135deg, ${color}15, #171b30)` }}>
                        <FeatureIcon size={26} color={color} /><strong>{title}</strong><p>{description}</p><small style={{ color }}>{action} <ArrowRight size={14} /></small>
                      </Link>
                    ))}
                  </div>
                </section>
                <section>
                  <div className="curiosity-section-heading"><h2>Continue Your Discovery</h2><p>Explore related knowledge topics.</p></div>
                  {relatedError ? <div className="wv-panel curiosity-state">Related topics could not be loaded.<button className="curiosity-primary-button" onClick={retry}>Retry</button></div> : related.length === 0 ? <div className="wv-panel curiosity-state">More related topics coming soon.</div> : <div className="curiosity-topic-grid">{related.map(item => <KnowledgeCard key={item.id} topic={item} />)}</div>}
                </section>
                <Link to="/curiosity" className="curiosity-primary-button">Explore More Topics <ArrowRight size={18} /></Link>
              </>
            )}
          </main>
          <RightSidebar />
        </div>
      </div>
    </div>
  );
}
