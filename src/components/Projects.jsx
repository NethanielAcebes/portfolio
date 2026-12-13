const projects = [
  {
    id: 1,
    title: "Pahiram (React)",
    category: "Web App",
    description:
      "A React rebuild of my USERDES Pahiram project, an equipment borrowing system. I split the pages into reusable components, used useState to handle borrowing, return confirmation, trust score, chat and notifications, and styled everything with Tailwind CSS.",
    tags: ["React", "Vite", "Tailwind CSS"],
    highlights: [
      "Reusable components for each page and feature",
      "State-driven borrowing, returns, chat and notifications",
      "Responsive layout styled with Tailwind CSS",
    ],
    live: "",
    repo: "https://github.com/NethanielAcebes/pahiram-react",
  },
  {
    id: 2,
    title: "Pahiram (Bootstrap)",
    category: "Website",
    description:
      "The original Pahiram website, built from my USERDES wireframe. I turned the wireframe into a responsive layout using Bootstrap's grid, navbar, cards and forms, and added JavaScript for the interactive parts.",
    tags: ["HTML", "Bootstrap", "JavaScript"],
    highlights: [
      "Built from my own USERDES wireframe",
      "Responsive Bootstrap grid, navbar, cards and forms",
      "JavaScript for the interactive parts",
    ],
    live: "",
    repo: "",
  },
  {
    id: 3,
    title: "MOBPROG Personal Profile",
    category: "Website",
    description: "A single page portfolio built for my MOBPROG midterm.",
    tags: ["React", "Router", "Sass", "Vercel"],
    highlights: [
      "Wong Kar-wai inspired design with a looping film-strip gallery and a night and day theme",
      "Uses Context, useReducer, Suspense, a HOC, a Portal and forwardRef",
      "Validated with the W3C HTML and CSS validators",
    ],
    live: "https://mobprog-it-252-react-w3schools-git-feature-2-d75746-apcndacebes.vercel.app/",
    repo: "https://github.com/apcndacebes/MOBPROG-IT252-react-w3schools/tree/feature/2_NA_customize_my_website",
  },
  {
    id: 4,
    title: "User Profile (WebProg)",
    category: "Website",
    description: "The first project I built in WebProg.",
    tags: ["HTML", "CSS"],
    highlights: [
      "My first personal profile page",
      "Built with plain HTML and CSS",
    ],
    live: "",
    repo: "https://github.com/NethanielAcebes/User-Profile-WebProg",
  },
  {
    id: 5,
    title: "Personal Developer Portfolio",
    category: "Website",
    description: "A single page portfolio built for my WebProg midterm.",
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

export default projects;