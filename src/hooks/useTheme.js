// useState stores the theme, and useEffect runs code when the theme changes.
import { useState, useEffect } from "react";

// This function decides which theme to start with when the page loads.
const getInitialTheme = () => {
  // try/catch protects us in case the browser blocks localStorage.
  try {
    // Read the theme the user saved last time.
    const saved = localStorage.getItem("theme");
    // If they saved "light" we use light, and anything else defaults to dark.
    return saved === "light" ? "light" : "dark";
  } catch {
    // If localStorage is not available, we just use dark mode.
    return "dark";
  }
};

// This is a custom hook that gives any component the theme and a way to change it.
export default function useTheme() {
  // The theme state starts with whatever getInitialTheme returns.
  const [theme, setTheme] = useState(getInitialTheme);

  // This effect runs every time the theme changes.
  useEffect(() => {
    // Add the "dark" class to the page in dark mode, and remove it in light mode.
    document.documentElement.classList.toggle("dark", theme === "dark");
    // Save the choice so the site remembers it after a refresh.
    try {
      localStorage.setItem("theme", theme);
    } catch {
      return;
    }
  }, [theme]);

  // This function flips between dark and light.
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  // Give the theme and the toggle function to whoever uses this hook.
  return { theme, toggleTheme };
}