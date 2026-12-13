// The projects are stored in an array of objects, so we can render them with .map().
// Each project has a unique id, which React uses as the key.
// The category is used by the filter buttons, and the tags show the tech used.
// The highlights are shown inside the details popup.
// If "live" is empty, the popup hides the Live Site button.
const projects = [
  {
    id: 1,
    title: "Pahiram (React)",
    category: "Web App",
    description: "A React rebuild of my USERDES Pahiram project, an equipment borrowing system.",
    tags: ["React", "Vite", "Tailwind CSS"],
    highlights: [
      "Rebuilt the USERDES wireframe as reusable React components",
      "Styled with Tailwind CSS and a mobile-first layout",
      "Data rendered from arrays with .map()",
    ],
    live: "",
    repo: "https://github.com/NethanielAcebes/pahiram-react",
  },
  {
    id: 2,
    title: "Pahiram (Bootstrap)",
    category: "Website",
    description: "The original Pahiram website built from my USERDES wireframe.",
    tags: ["HTML", "Bootstrap", "JavaScript"],
    highlights: [
      "Responsive layout using the Bootstrap grid",
      "Designed from a USERDES wireframe and user flow",
      "Clean, consistent spacing and typography",
    ],
    live: "",
    repo: "https://github.com/NethanielAcebes/Pahiram",
  },
  {
    id: 3,
    title: "MOBPROG Personal Profile",
    category: "Website",
    description: "A Wong Kar-wai inspired profile site with a looping film-strip gallery and a night and day theme.",
    tags: ["React", "Router", "Sass", "Vercel"],
    highlights: [
      "Uses Context, useReducer, Suspense, a HOC, a Portal and forwardRef",
      "Click-to-zoom lightbox and scroll-triggered animations",
      "Validated with the W3C HTML and CSS validators",
    ],
    live: "https://mobprog-it-252-react-w3schools-git-feature-2-d75746-apcndacebes.vercel.app/",
    repo: "https://github.com/apcndacebes/MOBPROG-IT252-react-w3schools/tree/feature/2_NA_customize_my_website",
  },
  {
    id: 4,
    title: "User Profile (WebProg)",
    category: "Website",
    description: "The first project I built in WebProg: a personal profile page.",
    tags: ["HTML", "CSS"],
    highlights: [
      "Built with plain HTML and CSS",
      "My first hands-on project in WebProg",
      "Practiced layout, colors and typography",
    ],
    live: "",
    repo: "https://github.com/NethanielAcebes/User-Profile-WebProg",
  },
  {
    id: 5,
    title: "Personal Developer Portfolio",
    category: "Website",
    description: "This site: a single page portfolio built for my WebProg midterm.",
    tags: ["React", "Vite", "Tailwind CSS", "GitHub Pages"],
    highlights: [
      "Persistent dark and light mode using useState, useEffect and localStorage",
      "Project filter, search and a details modal",
      "Live repositories fetched from the GitHub API",
    ],
    live: "https://nethanielacebes.github.io/portfolio/",
    repo: "https://github.com/NethanielAcebes/portfolio",
  },
];

// Export the array so the Projects section can use it.
export default projects;