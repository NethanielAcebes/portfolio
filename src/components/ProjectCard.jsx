export default function ProjectCard({ title, category, description, tags, onOpen }) {
  return (
    <article className="card flex flex-col">
      <span className="text-xs uppercase tracking-[0.3em] text-amber">{category}</span>
      <h3 className="mt-1 text-2xl">{title}</h3>
      <p className="mt-2 flex-1 text-muted">{description}</p>
      <ul className="my-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
      <button type="button" onClick={onOpen} className="btn self-start">
        Details
      </button>
    </article>
  );
}