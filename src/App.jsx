import { useLayoutEffect } from "react";
import useTheme from "./hooks/useTheme";
import projects from "./data/projects";
import skills from "./data/skills";
import socials from "./data/socials";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import GithubRepos from "./components/GithubRepos";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// These are the repo names that the GitHub section will show.
const featuredRepos = ["pahiram-react", "User-Profile-WebProg", "portfolio"];

export default function App() {
  // The theme lives here so the Navbar can read it and change it.
  const { theme, toggleTheme } = useTheme();

  // This sets up the scroll animation for every section except the hero.
  useLayoutEffect(() => {
    const sections = document.querySelectorAll("main > section:not(#home)");
    sections.forEach((section) => section.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        // Add "visible" when a section enters the screen, and remove it when it leaves.
        entries.forEach((entry) => {
          entry.target.classList.toggle("visible", entry.isIntersecting);
        });
      },
      { rootMargin: "-10% 0px -10% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About skills={skills} />
        <Projects projects={projects} />
        <GithubRepos username="NethanielAcebes" only={featuredRepos} projects={projects} />
        <Contact socials={socials} />
      </main>
      <Footer socials={socials} />
    </>
  );
}