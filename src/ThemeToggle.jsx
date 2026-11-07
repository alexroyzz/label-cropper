"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon.jsx";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem("lc-theme") === "dark") setDark(true);
    } catch (error) {
      console.warn("Could not read the saved color theme:", error);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.setItem("lc-theme", dark ? "dark" : "light");
    } catch (error) {
      console.warn("Could not save the selected color theme:", error);
    }
  }, [dark]);

  return (
    <button
      className="theme-toggle"
      onClick={() => setDark(!dark)}
      aria-label="Toggle dark mode"
    >
      <Icon name="moon" size={18} />
    </button>
  );
}
