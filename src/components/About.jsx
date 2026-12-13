import SectionTitle from "./SectionTitle";
import Icon from "./Icon";

// Each keyword is matched against a logo's name to find its official website.
// The order matters: "javascript" must come before "java", and "github" before "git".
const siteLinks = [
  ["html", "https://developer.mozilla.org/en-US/docs/Web/HTML"],
  ["tailwind", "https://tailwindcss.com"],
  ["css", "https://developer.mozilla.org/en-US/docs/Web/CSS"],
  ["javascript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"],
  ["java", "https://dev.java"],
  ["c++", "https://isocpp.org"],
  ["python", "https://www.python.org"],
  ["react", "https://react.dev"],
  ["bootstrap", "https://getbootstrap.com"],
  ["github", "https://github.com"],
  ["git", "https://git-scm.com"],
  ["code", "https://code.visualstudio.com"],
  ["vite", "https://vite.dev"],
  ["vercel", "https://vercel.com"],
  ["mysql", "https://www.mysql.com"],
  ["arduino", "https://www.arduino.cc"],
  ["wireshark", "https://www.wireshark.org"],
  ["ubuntu", "https://ubuntu.com"],
  ["kali", "https://www.kali.org"],
  ["fedora", "https://fedoraproject.org"],
];

// getLink returns the website for a logo name, or undefined if there is no match.
function getLink(name) {
  const lower = name.toLowerCase();
  const match = siteLinks.find(([keyword]) => lower.includes(keyword));
  return match ? match[1] : undefined;
}

// About shows two intro cards and the tech stack logos.
export default function About({ skills }) {
  return (
    <section id="about" className="px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle label="Chapter I" title="About Me" sub="A little about who I am." />

        {/* These two cards tell who I am and what I like. */}
        <div className="grid gap-8 md:grid-cols-2">
          <div className="card">
            <h3 className="mb-3 text-2xl text-amber">Who I Am</h3>
            <p>
              I'm a second year BSIT student at Asia Pacific College. I want to learn more about
              networking, cybersecurity, and different programming languages.
            </p>
          </div>
          <div className="card">
            <h3 className="mb-3 text-2xl text-amber">What I'm Into</h3>
            <p>I enjoy playing games, reading books, going outside, and doing photography.</p>
          </div>
        </div>

        {/* The hint sits right under the Tech Stack heading so people know the logos are clickable. */}
        <h3 className="mt-16 text-3xl text-amber">Tech Stack</h3>
        <p className="mb-6 mt-1 font-display text-sm italic text-muted">
          Click a logo to visit its official website.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* One card per group, and one clickable logo per item inside it. */}
          {skills.map(({ id, group, items }) => (
            <div key={id} className="card">
              <h4 className="mb-4 font-display text-xl italic">{group}</h4>
              <ul className="flex flex-wrap gap-4">
                {items.map(({ name, srcs }) => {
                  const link = getLink(name);
                  const logo = <Icon srcs={srcs} name={name} className="h-11 w-11" />;

                  return (
                    <li key={name}>
                      {/* If the logo has a website, it becomes a link that opens in a new tab. */}
                      {link ? (
                        <a
                          href={link}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={name}
                          className="block transition hover:-translate-y-1"
                        >
                          {logo}
                        </a>
                      ) : (
                        logo
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}