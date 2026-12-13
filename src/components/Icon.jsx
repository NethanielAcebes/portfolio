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

// MailIcon is a simple envelope that uses the current text color.
export function MailIcon({ className = "h-9 w-9" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}