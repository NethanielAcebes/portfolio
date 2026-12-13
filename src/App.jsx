// Import the custom theme hook and the data arrays.
import useTheme from "./hooks/useTheme";
import projects from "./data/projects";
import skills from "./data/skills";
import socials from "./data/socials";
// Import every section of the page as its own component.
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import GithubRepos from "./components/GithubRepos";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// These are the repo names that the GitHub section will show.
const featuredRepos = ["pahiram-react", "User-Profile-WebProg", "portfolio"];

// App is the main component that puts all the sections together.
export default function App() {
  // The theme lives here so the Navbar can read it and change it.
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      {/* The Navbar gets the theme and the toggle function as props. */}
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        {/* Each section receives the data it needs as props. */}
        <About skills={skills} />
        <Projects projects={projects} />
        <GithubRepos username="NethanielAcebes" only={featuredRepos} />
        <Contact socials={socials} />
      </main>
      <Footer socials={socials} />
    </>
  );
}