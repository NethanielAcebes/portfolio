// useState remembers which logo link we are currently trying.
import { useState } from "react";

// This is a simple envelope icon drawn with SVG, used for the email buttons.
export function MailIcon({ className = "h-8 w-8" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#1c1a17" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

// This component shows a logo image, and it tries the next link if one fails to load.
// Props: srcs is the list of image links, name is the tool's name, className is the size.
export default function Icon({ srcs, name, className = "h-8 w-8" }) {
  // The index says which link in the list we are on.
  const [index, setIndex] = useState(0);

  // If every link failed, we show the name as text so the space is never blank.
  if (index >= srcs.length) {
    return <span className="px-1 text-xs font-semibold text-black">{name}</span>;
  }

  return (
    <img
      src={srcs[index]}
      alt={name}
      title={name}
      loading="lazy"
      // When the image fails to load, move on to the next link in the list.
      onError={() => setIndex((i) => i + 1)}
      className={className}
    />
  );
}