// SectionTitle shows the chapter label, the big script title and a short line under it.
export default function SectionTitle(props) {
  // It accepts a few prop names so every section can use it the same way.
  const label = props.label ?? props.chapter ?? props.eyebrow ?? props.kicker;
  const title = props.title ?? props.heading;
  const sub = props.sub ?? props.subtitle ?? props.description ?? props.children;

  return (
    <div className="mb-10">
      {label && (
        <span className="text-xs uppercase tracking-[0.4em] text-amber">{label}</span>
      )}
      <h2 className="glow mt-2 font-script text-6xl not-italic leading-tight text-neon md:text-7xl">
        {title}
      </h2>
      {sub && <p className="mt-2 font-display text-lg italic text-muted">{sub}</p>}
    </div>
  );
}