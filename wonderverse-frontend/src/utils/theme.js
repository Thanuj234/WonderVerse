import { useSyncExternalStore } from "react";

const THEME_KEY = "wonderverse_theme";
const THEME_EVENT = "wonderverse:theme-change";

export function getTheme() {
  return localStorage.getItem(THEME_KEY) === "light"
    ? "light"
    : "dark";
}

export function applyTheme(theme) {
  const selectedTheme =
    theme === "light" ? "light" : "dark";

  document.documentElement.setAttribute(
    "data-theme",
    selectedTheme
  );

  localStorage.setItem(
    THEME_KEY,
    selectedTheme
  );

  window.dispatchEvent(
    new Event(THEME_EVENT)
  );

  return selectedTheme;
}

export function toggleTheme() {
  return applyTheme(
    getTheme() === "dark" ? "light" : "dark"
  );
}

function subscribe(callback) {
  const handleStorage = event => {
    if (
      event.key === THEME_KEY ||
      event.key === null
    ) {
      document.documentElement.setAttribute(
        "data-theme",
        getTheme()
      );

      callback();
    }
  };

  window.addEventListener(
    THEME_EVENT,
    callback
  );

  window.addEventListener(
    "storage",
    handleStorage
  );

  return () => {
    window.removeEventListener(
      THEME_EVENT,
      callback
    );

    window.removeEventListener(
      "storage",
      handleStorage
    );
  };
}

export function useTheme() {
  return useSyncExternalStore(
    subscribe,
    getTheme,
    () => "dark"
  );
}

applyTheme(getTheme());