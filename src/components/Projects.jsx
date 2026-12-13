import { useState, useMemo, useRef, useCallback } from "react";
import SectionTitle from "./SectionTitle";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Projects({ projects }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const searchRef = useRef(null);

  const categories = useMemo(() => ["All", ...new Set(projects.map((p) => p.category))], [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const haystack = `${p.title} ${p.description} ${p.tags.join(" ")}`.toLowerCase();
      return matchesCategory && haystack.includes(q);
    });
  }, [projects, query, category]);

  const closeModal = useCallback(() => setSelected(null), []);

  const clearSearch = () => {
    setQuery("");
    searchRef.current.focus();
  };

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle label="Chapter II" title="Projects" subtitle="Things I have built so far." />

      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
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

      {filtered.length === 0 ? (
        <p className="font-display italic text-muted">No projects match your search.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.id} {...project} onOpen={() => setSelected(project)} />
          ))}
        </div>
      )}

      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  );
}