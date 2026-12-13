// Import the function that lets us write the Vite settings.
import { defineConfig } from "vite";
// Import the plugin that lets Vite understand React and JSX.
import react from "@vitejs/plugin-react";
// Import the plugin that turns on Tailwind CSS.
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // The base path matches the repo name so the site works on GitHub Pages.
  base: "/portfolio/",
  // Turn on the React and Tailwind plugins.
  plugins: [react(), tailwindcss()],
});