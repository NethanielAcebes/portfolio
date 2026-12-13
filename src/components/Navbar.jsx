// useState keeps track of whether the mobile menu is open.
import { useState } from "react";

// The nav links are stored in an array so we can build the menu with .map().
const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "repos", label: "GitHub" },
  { id: "contact", label: "Contact" },
];

// This is the sun icon, which is shown in dark mode to switch to light.
function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

// This is the moon icon, which is shown in light mode to switch to dark.
function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

// The Navbar receives the current theme and the toggle function from App as props.
export default function Navbar({ theme, onToggleTheme }) {
  // This state is true when the mobile menu is open.
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        {/* This is the menu button, and it only shows on phones. */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="btn px-3 py-1 text-xs md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
        {/* This empty space keeps the links centered on desktop. */}
        <div className="hidden w-10 md:block" />

        {/* The desktop links are made by looping over the links array with .map(). */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="font-display text-sm uppercase italic tracking-[0.25em] transition hover:text-neon"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* The theme button shows a sun in dark mode and a moon in light mode. */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className="btn flex h-10 w-10 items-center justify-center px-0 py-0"
        >
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
        </button>
      </nav>

      {/* The mobile menu only appears when "open" is true, and it closes after a link is clicked. */}
      {open && (
        <ul className="flex flex-col gap-1 border-t border-line bg-bg px-5 py-3 md:hidden">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="block py-2 font-display uppercase italic tracking-[0.25em] hover:text-neon"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}