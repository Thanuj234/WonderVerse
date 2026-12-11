    import { Orbit } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" className="brand-logo">
      <div className="logo-icon">
        <Orbit size={32} />
      </div>

      <span>
        Wonder<span className="gradient-text">Verse</span>
      </span>
    </Link>
  );
}