export default function Footer({ socials }) {
  return (
    <footer className="border-t border-line px-5 py-10 text-center text-sm text-muted">
      <ul className="mb-4 flex flex-wrap justify-center gap-6">
        {socials.map(({ id, label, href }) => (
          <li key={id}>
            <a href={href} target="_blank" rel="noreferrer" className="uppercase tracking-widest hover:text-neon">
              {label}
            </a>
          </li>
        ))}
      </ul>
      <p>&copy; {new Date().getFullYear()} Nethaniel Acebes | IT252 | Built with React, Vite and Tailwind CSS</p>
    </footer>
  );
}