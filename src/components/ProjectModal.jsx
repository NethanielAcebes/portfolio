// useEffect lets us add and remove the keyboard listener.
import { useEffect } from "react";
// createPortal draws the popup outside the normal page structure so it can cover the whole screen.
import { createPortal } from "react-dom";

// The modal receives the selected project and a function to close it.
export default function ProjectModal({ project, onClose }) {
  // This effect runs whenever the selected project changes.
  useEffect(() => {
    // If no project is selected, there is nothing to set up.
    if (!project) return;

    // Close the popup when the user presses the Escape key.
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    // Start listening for key presses, and stop the page behind from scrolling.
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    // The cleanup function undoes both when the popup closes.
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  // If there is no selected project, we draw nothing.
  if (!project) return null;

  // Destructure the project so we can use its parts directly.
  const { title, category, description, tags, highlights, live, repo } = project;

  return createPortal(
    // Clicking the dark background closes the popup.
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* stopPropagation makes sure clicking inside the box does not close the popup. */}
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto border border-line border-t-4 border-t-ember bg-panel p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-xs uppercase tracking-[0.3em] text-amber">{category}</span>
        <h3 className="mt-1 text-3xl">{title}</h3>
        <p className="mt-3 text-muted">{description}</p>

        <h4 className="mt-5 font-display text-lg italic text-amber">Highlights</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {/* The highlights are strings, so each one is its own key. */}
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
          {/* The Live Site button only appears if the project has a live link. */}
          {live && (
            <a href={live} target="_blank" rel="noreferrer" className="btn">
              Live Site
            </a>
          )}
          {/* The Repository button only appears if the project has a repo link. */}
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
    // The popup is attached directly to the body of the page.
    document.body
  );
}