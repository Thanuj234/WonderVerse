import { useEffect, useState } from "react";
import { Orbit, Server, Database } from "lucide-react";
import { motion } from "framer-motion";
import api from "./api/api";
import "./styles/global.css";
import "./App.css";

function App() {
  const [status, setStatus] = useState("Checking...");

  useEffect(() => {
    api.get("/health")
      .then((response) => {
        setStatus(
          response.data.status === "UP"
            ? "Connected"
            : "Unavailable"
        );
      })
      .catch(() => {
        setStatus("Disconnected");
      });
  }, []);

  return (
    <main className="setup-page">

      <motion.div
        className="brand-icon"
        animate={{ rotate: 360 }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <Orbit size={90} />
      </motion.div>

      <p className="eyebrow">
        YOUR UNIVERSE AWAITS
      </p>

      <h1>WonderVerse</h1>

      <h2>The world is bigger than your feed.</h2>

      <p className="description">
        Discover. Experience. Connect.
      </p>

      <div className="setup-card">

        <div className="status-row">
          <Server size={24} />

          <span>Spring Boot Backend</span>

          <strong
            className={
              status === "Connected"
                ? "connected"
                : "pending"
            }
          >
            {status}
          </strong>
        </div>

        <div className="status-row">
          <Database size={24} />
          <span>Database</span>
          <strong>MySQL</strong>
        </div>

        <p className="setup-note">
          React + Java + Spring Boot + MySQL
        </p>

      </div>

    </main>
  );
}

export default App;