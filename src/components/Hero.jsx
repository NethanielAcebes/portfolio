import { useState, useEffect } from "react";

// Clock shows the live time and updates every second.
function Clock() {
  // This state holds the current time.
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    // setInterval runs every second and updates the time.
    const id = setInterval(() => setNow(new Date()), 1000);
    // The cleanup stops the timer when the component is removed, so it does not keep running.
    return () => clearInterval(id);
  }, []);

  return (
    <div className="absolute bottom-6 right-5 z-10 font-mono text-xs tracking-[0.3em] text-amber sm:text-sm">
      {now.toLocaleTimeString("en-US")}
    </div>
  );
}

// Hero is the first section with my name and the two buttons.
export default function Hero() {
  return (
    <section
      id="home"
      className="hero-glow relative flex min-h-screen items-center overflow-hidden"
    >
      {/* This fade blends the bottom of the hero into the page color. */}
      <div className="absolute inset-x-0 bottom-0 z-[5] h-24 bg-gradient-to-t from-bg to-transparent" />
      <Clock />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-16">
        <span className="text-xs uppercase tracking-[0.4em] text-amber">
          Personal Developer Portfolio
        </span>
        {/* The greeting and the name are on separate lines, and the name has a green glow. */}
        <h1 className="mt-4 font-script text-7xl not-italic leading-[1.05] md:text-9xl">
          <span className="block">Hello, I'm</span>
          <span className="glow block text-neon [text-shadow:0_0_24px_var(--neon)]">
            Nethaniel Acebes
          </span>
        </h1>
        <p className="mt-6 font-display text-xl italic text-muted md:text-2xl">BSIT IT252</p>
        {/* These two links scroll down to the Projects and Contact sections. */}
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