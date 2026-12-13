// This component draws one project card.
// The props are destructured, and onOpen is a function passed down from the Projects section.
export default function ProjectCard({ title, category, description, tags, onOpen }) {
  return (
    <article className="card flex flex-col">
      <span className="text-xs uppercase tracking-[0.3em] text-amber">{category}</span>
      <h3 className="mt-1 text-2xl">{title}</h3>
      <p className="mt-2 flex-1 text-muted">{description}</p>
      <ul className="my-4 flex flex-wrap gap-2">
        {/* Each tech tag is made with .map(), and the tag text is unique so it works as the key. */}
        {tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
      {/* Clicking this button runs onOpen, which opens the details popup. */}
      <button type="button" onClick={onOpen} className="btn self-start">
        Details
      </button>
    </article>
  );
}