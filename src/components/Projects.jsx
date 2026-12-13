// These are the React hooks used in this section.
import { useState, useMemo, useRef, useCallback } from "react";
import SectionTitle from "./SectionTitle";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

// Projects receives the projects array from App.
export default function Projects({ projects }) {
  // This state stores what the user typed in the search box.
  const [query, setQuery] = useState("");
  // This state stores which category button is selected.
  const [category, setCategory] = useState("All");
  // This state stores the project whose details popup is open, or null if none.
  const [selected, setSelected] = useState(null);
  // This ref points to the search input so we can focus it later.
  const searchRef = useRef(null);

  // useMemo builds the category list once, with "All" first and no duplicates, and only rebuilds it when projects change.
  const categories = useMemo(() => ["All", ...new Set(projects.map((p) => p.category))], [projects]);

  // useMemo also caches the filtered list, and it only recalculates when the search or category changes.
  const filtered = useMemo(() => {
    // Lowercase the search so it is not case sensitive.
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      // A project matches the category if "All" is chosen or the categories are the same.
      const matchesCategory = category === "All" || p.category === category;
      // We search through the title, description and tags together.
      const haystack = `${p.title} ${p.description} ${p.tags.join(" ")}`.toLowerCase();
      return matchesCategory && haystack.includes(q);
    });
  }, [projects, query, category]);

  // useCallback keeps the same close function between renders, so the modal does not restart its effect.
  const closeModal = useCallback(() => setSelected(null), []);

  // This clears the search and puts the cursor back in the search box using the ref.
  const clearSearch = () => {
    setQuery("");
    searchRef.current.focus();
  };

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle label="Chapter II" title="Projects" subtitle="Things I have built so far." />

      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {/* One filter button is made for every category. The selected one gets a filled background. */}
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`btn px-4 py-1 text-xs ${c === category ? "bg-neon text-bg" : ""}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          {/* This is a controlled input: its value comes from state, and typing updates the state. */}
          <input
            ref={searchRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or tech"
            aria-label="Search projects"
            className="field md:w-64"
          />
          <button type="button" onClick={clearSearch} className="btn px-3 text-xs">
            Clear
          </button>
        </div>
      </div>

      {/* If nothing matches we show a message, and otherwise we show the cards. */}
      {filtered.length === 0 ? (
        <p className="font-display italic text-muted">No projects match your search.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {/* The spread operator passes every property of the project as a prop. */}
          {filtered.map((project) => (
            <ProjectCard key={project.id} {...project} onOpen={() => setSelected(project)} />
          ))}
        </div>
      )}

      {/* The popup shows details for the selected project and closes with closeModal. */}
      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  );
}