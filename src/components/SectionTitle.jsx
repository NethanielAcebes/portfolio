export default function SectionTitle({ label, title, subtitle }) {
  return (
    <div className="mb-10">
      <span className="text-xs uppercase tracking-[0.4em] text-amber">{label}</span>
      <h2 className="font-script text-5xl not-italic text-neon md:text-6xl">{title}</h2>
      {subtitle && <p className="mt-2 font-display italic text-muted">{subtitle}</p>}
    </div>
  );
}