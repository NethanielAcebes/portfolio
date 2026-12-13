// This is a small reusable component that prints the label, title and subtitle of a section.
// The props are destructured right in the function parameters.
export default function SectionTitle({ label, title, subtitle }) {
  return (
    <div className="mb-10">
      {/* The small chapter label above the title. */}
      <span className="text-xs uppercase tracking-[0.4em] text-amber">{label}</span>
      {/* The big title in the script font. */}
      <h2 className="font-script text-5xl not-italic text-neon md:text-6xl">{title}</h2>
      {/* The subtitle only shows up when one is given. */}
      {subtitle && <p className="mt-2 font-display italic text-muted">{subtitle}</p>}
    </div>
  );
}