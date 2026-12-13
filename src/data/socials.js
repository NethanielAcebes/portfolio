// The social links are stored in an array of objects, so the Contact section and the Footer can both use them.
// "srcs" is a list of image links. If the first one fails to load, the next one is tried.
// "mail: true" means the entry is an email, so it is shown as text and not as a logo.
// Instagram has no image links because its icon is drawn as SVG in Icon.jsx.
const socials = [
  {
    id: 1,
    label: "GitHub",
    href: "https://github.com/NethanielAcebes",
    srcs: [
      "https://cdn.simpleicons.org/github",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    ],
  },
  {
    id: 2,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nethaniel-jan-acebes-29a127398/",
    srcs: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg",
      "https://cdn.simpleicons.org/linkedin/0A66C2",
    ],
  },
  {
    id: 3,
    label: "Personal Email",
    href: "mailto:nethaniel.acebes@gmail.com",
    value: "nethaniel.acebes@gmail.com",
    mail: true,
  },
  {
    id: 4,
    label: "School Email",
    href: "mailto:ndacebes@student.apc.edu.ph",
    value: "ndacebes@student.apc.edu.ph",
    mail: true,
  },
  {
    id: 5,
    label: "Facebook",
    href: "https://www.facebook.com/nethaniel.acebes",
    srcs: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg",
      "https://cdn.simpleicons.org/facebook/0866FF",
    ],
  },
  {
    id: 6,
    label: "Instagram",
    href: "https://www.instagram.com/mofu_tofu45/?hl=en",
    srcs: [],
  },
  {
    id: 7,
    label: "Spotify",
    href: "https://open.spotify.com/user/31c2xcsrxkvlsa7lw5r5qp7olacq?si=d3b384c3dabf468f",
    srcs: [
      "https://cdn.simpleicons.org/spotify/1DB954",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spotify/spotify-original.svg",
    ],
  },
];

// This exports the array so other files can import it.
export default socials;