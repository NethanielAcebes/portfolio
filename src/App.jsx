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

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About skills={skills} />
        <Projects projects={projects} />
        <GithubRepos username="NethanielAcebes" />
        <Contact socials={socials} />
      </main>
      <Footer socials={socials} />
    </>
  );
}