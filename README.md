# Personal Developer Portfolio

A single page portfolio built for my WebProg midterm it consists of who I am, my tech stack, my projects, my live GitHub repositories and how to contact me.

**Live site:** https://nethanielacebes.github.io/portfolio/

# Built with

- React and Vite
- Tailwind CSS
- GitHub Pages (deployed with gh-pages)

# Features

- Persistent dark and light mode using useState, useEffect and localStorage
- Responsive navbar with a mobile menu
- Project filter and search using useMemo and useRef
- Project details popup built with a React portal
- Live repositories fetched from the GitHub API with loading and error states
- Contact form with validation
- Data stored in arrays and rendered with .map(), unique keys and destructured props

# Run it locally

1. Clone the repo: `git clone https://github.com/NethanielAcebes/portfolio.git`
2. Go into the folder: `cd portfolio`
3. Install the packages: `npm install`
4. Start the site: `npm run dev`
5. Open the link shown in the terminal (it ends in `/portfolio/`)

# Project structure

- `src/components/` has the reusable components (Navbar, Hero, About, Projects, GithubRepos, Contact, Footer and more)
- `src/data/` has the arrays for projects, skills and social links
- `src/hooks/useTheme.js` handles dark and light mode

## Author

Nethaniel Acebes, BSIT IT252, Asia Pacific College
