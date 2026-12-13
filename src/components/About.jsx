import SectionTitle from "./SectionTitle";

export default function About({ skills }) {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle label="Chapter I" title="About Me" subtitle="A little about who I am." />

      <div className="grid gap-8 md:grid-cols-2">
        <div className="card">
          <h3 className="mb-2 text-2xl text-amber">Who I Am</h3>
          <p>
            I'm a second-year BSIT student at Asia Pacific College. I want to learn more about
            networking, how systems work, and different programming languages.
          </p>
        </div>

        <div className="card">
          <h3 className="mb-2 text-2xl text-amber">What I'm Into</h3>
          <p>I enjoy playing games, reading books, going outside, and doing photography.</p>
        </div>
      </div>

      <h3 className="mb-4 mt-12 text-3xl text-amber">Tech Stack</h3>
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map(({ id, group, items }) => (
          <div key={id} className="card">
            <h4 className="mb-3 font-display text-xl italic">{group}</h4>
            <ul className="flex flex-wrap gap-2">
              {items.map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}