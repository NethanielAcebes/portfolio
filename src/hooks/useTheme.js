import { useState, useEffect } from "react";

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem("theme");
    return saved === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
};

export default function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("theme", theme);
    } catch {
      return;
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return { theme, toggleTheme };
}