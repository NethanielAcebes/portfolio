// These helper functions build the web address of a logo image so we don't repeat long links.
const dev = (name) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;
const si = (slug, color) => `https://cdn.simpleicons.org/${slug}/${color}`;

// The skills are stored as an array of objects, so we can loop over them with .map().
// Each group has a unique id, a group name, and a list of items.
// Each item has a name and a list of logo links, and the backup link is used if the first one fails.
const skills = [
  {
    id: 1,
    group: "Languages",
    items: [
      { name: "HTML", srcs: [dev("html5")] },
      { name: "CSS", srcs: [dev("css3")] },
      { name: "JavaScript", srcs: [dev("javascript")] },
      { name: "Java", srcs: [dev("java")] },
      { name: "C++", srcs: [dev("cplusplus")] },
      { name: "Python", srcs: [dev("python")] },
    ],
  },
  {
    id: 2,
    group: "Frameworks",
    items: [
      { name: "React", srcs: [dev("react")] },
      { name: "Tailwind CSS", srcs: [dev("tailwindcss")] },
      { name: "Bootstrap", srcs: [dev("bootstrap")] },
    ],
  },
  {
    id: 3,
    group: "Tools",
    items: [
      { name: "Git", srcs: [dev("git")] },
      { name: "GitHub", srcs: [dev("github")] },
      { name: "VS Code", srcs: [dev("vscode")] },
      { name: "Vite", srcs: [dev("vitejs"), si("vite", "646CFF")] },
      { name: "Vercel", srcs: [dev("vercel")] },
    ],
  },
  {
    id: 4,
    group: "Others",
    items: [
      { name: "MySQL", srcs: [dev("mysql")] },
      { name: "Arduino", srcs: [dev("arduino"), si("arduino", "00979D")] },
      { name: "Wireshark", srcs: [dev("wireshark"), si("wireshark", "1679A7")] },
    ],
  },
  {
    id: 5,
    group: "Linux",
    items: [
      { name: "Ubuntu", srcs: [dev("ubuntu"), si("ubuntu", "E95420")] },
      { name: "Kali Linux", srcs: [dev("kalilinux"), si("kalilinux", "557C94")] },
      { name: "Fedora", srcs: [dev("fedora"), si("fedora", "51A2DA")] },
    ],
  },
];

// Export the array so other files can import it.
export default skills;