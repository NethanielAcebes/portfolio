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
      className="hero-glow relative flex min-h-screen items-center overflow-hidden"
    >
      <div className="absolute inset-x-0 bottom-0 z-[5] h-24 bg-gradient-to-t from-bg to-transparent" />
      <Clock />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-16">
        <span className="text-xs uppercase tracking-[0.4em] text-amber">
          Personal Developer Portfolio
        </span>
        <h1 className="mt-4 font-script text-7xl not-italic leading-[1.05] md:text-9xl">
          <span className="block">Hello, I'm</span>
          <span className="glow block text-neon [text-shadow:0_0_24px_var(--neon)]">
            Nethaniel Acebes
          </span>
        </h1>
        <p className="mt-6 font-display text-xl italic text-muted md:text-2xl">BSIT IT252</p>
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