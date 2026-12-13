import { useState, useEffect } from "react";

function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="absolute bottom-6 right-5 z-10 font-mono text-xs tracking-[0.3em] text-amber sm:text-sm">
      {now.toLocaleTimeString("en-US")}
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[radial-gradient(ellipse_at_80%_30%,rgba(215,38,61,0.28),transparent_55%),radial-gradient(ellipse_at_15%_80%,rgba(43,255,136,0.16),transparent_50%)]"
    >
      <div className="absolute inset-x-0 bottom-0 z-[5] h-24 bg-gradient-to-t from-bg to-transparent" />
      <div className="absolute right-[6%] top-[22%] h-40 w-40 animate-flicker rounded-full border-2 border-ember shadow-[0_0_30px_var(--ember)] sm:h-64 sm:w-64" />
      <div className="absolute right-[22%] top-[55%] h-20 w-20 animate-flicker rounded-full border-2 border-neon shadow-[0_0_30px_var(--neon)] [animation-delay:1.5s] sm:h-28 sm:w-28" />
      <Clock />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-16">
        <span className="text-xs uppercase tracking-[0.4em] text-amber">A developer portfolio</span>
        <h1 className="mt-3 font-script text-6xl not-italic leading-tight md:text-8xl">
          Hello, I'm <span className="text-neon [text-shadow:0_0_20px_var(--neon)]">Nethaniel Acebes</span>
        </h1>
        <p className="mt-4 font-display text-xl italic text-muted md:text-2xl">
          BSIT student and aspiring web developer
        </p>
        <p className="mt-2 max-w-xl text-muted">
          Tagline placeholder: write one short line about what you build and what you want to learn.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className="btn">
            View Projects
          </a>
          <a href="#contact" className="btn btn-ember">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}