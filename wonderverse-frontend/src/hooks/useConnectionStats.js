import { useEffect, useState } from "react";

import {
  getConnectionStats,
} from "../api/integrationApi";

import { useAuth } from "../context/AuthContext";

export default function useConnectionStats() {

  const { user } = useAuth();

  const [stats, setStats] = useState(null);

  const [error, setError] = useState(false);

  useEffect(() => {

    let active = true;

    let fetching = false;

    setStats(null);
    setError(false);

    if (!user?.id) return;

    const load = async () => {

      if (fetching) return;

      fetching = true;

      try {

        const data = await getConnectionStats();

        if (active) {

          setStats(data);
          setError(false);
        }

      } catch {

        if (active) {
          setError(true);
        }

      } finally {

        fetching = false;
      }
    };

    load();

    const interval = setInterval(load, 10000);

    return () => {

      active = false;

      clearInterval(interval);
    };

  }, [user?.id]);

  return { stats, error };
}