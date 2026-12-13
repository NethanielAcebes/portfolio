// StrictMode helps catch mistakes while we are developing.
import { StrictMode } from "react";
// createRoot is how React attaches our app to the page.
import { createRoot } from "react-dom/client";
// Load the global Tailwind styles for the whole site.
import "./index.css";
// Load the main App component.
import App from "./App.jsx";

// Find the div with the id "root" in index.html and render the app inside it.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);