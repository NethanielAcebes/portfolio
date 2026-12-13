import { useState, useMemo, useRef, useCallback } from "react";
import SectionTitle from "./SectionTitle";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

// Projects shows the filter buttons, the search box and the project cards.
export default function Projects({ projects }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const searchRef = useRef(null);

  // The category buttons are built from the data, so new categories appear by themselves.
  const categories = useMemo(
    () => ["All", ...new Set(projects.map((p) => p.category))],
    [projects]
  );

  // useMemo keeps the filtered list so it is only recalculated when the filter or search changes.
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesSearch =
        q === "" ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [projects, category, query]);

  // Clear resets the filters and puts the cursor back in the search box.
  const handleClear = useCallback(() => {
    setCategory("All");
    setQuery("");
    searchRef.current?.focus();
  }, []);

  const handleClose = useCallback(() => setSelected(null), []);

  return (
    <section id="projects" className="px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle label="Chapter II" title="Projects" sub="Things I have built so far." />

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setCategory(name)}
                className={`border border-neon px-3 py-1 text-xs uppercase tracking-widest transition ${
                  category === name ? "bg-neon text-bg" : "text-neon hover:bg-neon hover:text-bg"
                }`}
              >
                {name}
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
              className="field w-56"
            />
            <button
              type="button"
              onClick={handleClear}
              className="border border-neon px-3 text-xs uppercase tracking-widest text-neon transition hover:bg-neon hover:text-bg"
            >
              Clear
            </button>
          </div>
        </div>

        {visible.length === 0 && <p className="text-muted">No projects match your search.</p>}

        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={setSelected} />
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={handleClose} />}
    </section>
  );
}