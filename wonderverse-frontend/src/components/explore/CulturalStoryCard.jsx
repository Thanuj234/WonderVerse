import { useState } from "react";

import { Link } from "react-router-dom";

import {
  BookOpen,
  Clock,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export default function CulturalStoryCard({ story }) {

  const [expanded, setExpanded] = useState(false);

  return (

    <article className="wv-panel ex-story-card">

      <div className="ex-story-icon">

        <BookOpen size={25} />

      </div>

      <small className="ex-category">

        {story.countryName} · {story.category}

      </small>

      <h3>{story.title}</h3>

      <p>{story.summary}</p>

      <span className="ex-location">

        <Clock size={14} />

        About {story.readingMinutes} min read

      </span>

      {expanded && (

        <div className="ex-story-content">

          {story.content}

          <Link
            className="ex-discover-link"
            to={`/explore/${story.countryCode}`}
          >

            Explore {story.countryName}

          </Link>

        </div>

      )}

      <button
        type="button"
        className="wv-secondary-button"
        onClick={() => setExpanded(value => !value)}
        aria-expanded={expanded}
      >

        {expanded ? "Read less" : "Read story"}

        {expanded
          ? <ChevronUp size={16} />
          : <ChevronDown size={16} />
        }

      </button>

    </article>
  );
}