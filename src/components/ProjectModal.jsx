import { useEffect } from "react";
import { createPortal } from "react-dom";

// ProjectModal is the details popup. A portal renders it on the body so it covers the whole page.
export default function ProjectModal({ project, onClose }) {
  const { category, title, description, highlights, tags, live, repo } = project;

  useEffect(() => {
    // Pressing Escape closes the popup.
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    // The page behind the popup should not scroll while it is open.
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto border border-line border-t-4 border-t-ember bg-panel p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-xs uppercase tracking-[0.3em] text-amber">{category}</span>
        <h3 className="mt-1 text-3xl">{title}</h3>
        <p className="mt-3 text-muted">{description}</p>

        <h4 className="mt-6 font-display text-xl italic text-amber">Highlights</h4>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          {live && (
            <a href={live} target="_blank" rel="noreferrer" className="btn">
              Live Site
            </a>
          )}
          {repo && (
            <a href={repo} target="_blank" rel="noreferrer" className="btn">
              Repository
            </a>
          )}
          <button type="button" onClick={onClose} className="btn btn-ember">
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}