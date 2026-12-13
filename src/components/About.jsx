// SectionTitle prints the heading, and Icon prints each tech logo.
import SectionTitle from "./SectionTitle";
import Icon from "./Icon";

// About receives the skills array as a prop from App.
export default function About({ skills }) {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle label="Chapter I" title="About Me" subtitle="A little about who I am." />

      {/* These two cards hold my short background and my interests. */}
      <div className="grid gap-8 md:grid-cols-2">
        <div className="card">
          <h3 className="mb-2 text-2xl text-amber">Who I Am</h3>
          <p>
            I'm a second year BSIT student at Asia Pacific College. I want to learn more about
            networking, cybersecurity, and different programming languages.
          </p>
        </div>

        <div className="card">
          <h3 className="mb-2 text-2xl text-amber">What I'm Into</h3>
          <p>I enjoy playing games, reading books, going outside, and doing photography.</p>
        </div>
      </div>

      <h3 className="mb-4 mt-12 text-3xl text-amber">Tech Stack</h3>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* The outer .map() makes one card for each group of skills. The key is the group's unique id. */}
        {skills.map(({ id, group, items }) => (
          <div key={id} className="card">
            <h4 className="mb-3 font-display text-xl italic">{group}</h4>
            <ul className="flex flex-wrap gap-3">
              {/* The inner .map() makes one logo for each tool in the group. The key is the tool's name. */}
              {items.map(({ name, srcs }) => (
                <li key={name} className="flex h-12 min-w-12 items-center justify-center rounded bg-white/90 p-2" title={name}>
                  <Icon srcs={srcs} name={name} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}