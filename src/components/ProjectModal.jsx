import { useEffect } from "react";
import { createPortal } from "react-dom";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  const { title, category, description, tags, highlights, live, repo } = project;

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto border border-line border-t-4 border-t-ember bg-panel p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-xs uppercase tracking-[0.3em] text-amber">{category}</span>
        <h3 className="mt-1 text-3xl">{title}</h3>
        <p className="mt-3 text-muted">{description}</p>

        <h4 className="mt-5 font-display text-lg italic text-amber">Highlights</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <ul className="my-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3">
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