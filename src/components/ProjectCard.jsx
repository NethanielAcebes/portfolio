// ProjectCard shows one project and a Details button that opens the popup.
// It gets the project and the onSelect function as props, and destructures what it needs.
export default function ProjectCard({ project, onSelect }) {
  const { category, title, description, tags } = project;

  return (
    <article className="card flex flex-col">
      {/* The small label above the title shows if it is a Web App or a Website. */}
      <span className="text-xs uppercase tracking-[0.3em] text-amber">{category}</span>
      <h3 className="mt-1 text-2xl">{title}</h3>
      {/* line-clamp-3 cuts long descriptions after three lines. The full text is in the popup. */}
      <p className="mt-3 line-clamp-3 text-muted">{description}</p>

      {/* The tags are shown with map, and each tag is its own key. */}
      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>

      {/* Clicking Details sends this project up to Projects.jsx, which opens the popup. */}
      <button type="button" onClick={() => onSelect(project)} className="btn mt-5 self-start">
        Details
      </button>
    </article>
  );
}