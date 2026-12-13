import { useState } from "react";

// These logos are black, so they turn white in dark mode to stay visible.
const invertInDark = ["github", "vercel"];

// Icon shows a logo and tries the next image link if one fails to load.
export default function Icon({ srcs = [], name, className = "h-9 w-9" }) {
  const [index, setIndex] = useState(0);
  const src = srcs[index];

  // If every link fails, show the name as text instead.
  if (!src) {
    return <span className="text-xs uppercase tracking-wider text-muted">{name}</span>;
  }

  const invert = invertInDark.includes(name.toLowerCase()) ? "dark:invert" : "";

  return (
    <img
      src={src}
      alt={name}
      title={name}
      loading="lazy"
      className={`${className} object-contain ${invert}`}
      onError={() => setIndex((i) => i + 1)}
    />
  );
}

// InstagramIcon is drawn as SVG with the modern gradient square, so it needs no image link.
export function InstagramIcon({ className = "h-9 w-9" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ig-gradient" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#feda75" />
          <stop offset="0.35" stopColor="#fa7e1e" />
          <stop offset="0.6" stopColor="#d62976" />
          <stop offset="1" stopColor="#4f5bd5" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#ig-gradient)" />
      <rect x="5.2" y="5.2" width="13.6" height="13.6" rx="4" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="16.3" cy="7.7" r="0.95" fill="#fff" />
    </svg>
  );
}