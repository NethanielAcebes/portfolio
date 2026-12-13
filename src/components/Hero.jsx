// useState stores the current time, and useEffect starts the timer.
import { useState, useEffect } from "react";

// This small component shows a live clock in the corner of the hero.
function Clock() {
  // The state holds the current time and starts with right now.
  const [now, setNow] = useState(new Date());

  // This effect runs once when the clock appears on the page.
  useEffect(() => {
    // Every second, update the state with the new time.
    const id = setInterval(() => setNow(new Date()), 1000);
    // The cleanup function stops the timer when the clock leaves the page.
    return () => clearInterval(id);
  }, []);

  return (
    <div className="absolute bottom-6 right-5 z-10 font-mono text-xs tracking-[0.3em] text-amber sm:text-sm">
      {/* Turn the time into a readable text like 12:07:16 AM. */}
      {now.toLocaleTimeString("en-US")}
    </div>
  );
}

// The Hero is the first thing visitors see: my name, my section, and two buttons.
export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[radial-gradient(ellipse_at_80%_30%,rgba(215,38,61,0.28),transparent_55%),radial-gradient(ellipse_at_15%_80%,rgba(43,255,136,0.16),transparent_50%)]"
    >
      {/* This gradient fades the bottom of the hero into the page color. */}
      <div className="absolute inset-x-0 bottom-0 z-[5] h-24 bg-gradient-to-t from-bg to-transparent" />
      {/* The live clock sits in the corner. */}
      <Clock />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-16">
        <span className="text-xs uppercase tracking-[0.4em] text-amber">Personal Developer Portfolio</span>
        <h1 className="mt-3 font-script text-6xl not-italic leading-tight md:text-8xl">
          Hello, I'm <span className="text-neon [text-shadow:0_0_20px_var(--neon)]">Nethaniel Acebes</span>
        </h1>
        <p className="mt-4 font-display text-xl italic text-muted md:text-2xl">BSIT IT252</p>
        <div className="mt-8 flex flex-wrap gap-4">
          {/* These two buttons scroll down to the Projects and Contact sections. */}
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