// The same helper functions are used here to build the logo links.
const dev = (name) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;
const si = (slug, color) => `https://cdn.simpleicons.org/${slug}/${color}`;

// Each contact is an object with an id, a label, a link, and logo sources.
// The "mail" flag tells the Contact section to draw an envelope icon instead of loading an image.
// The "#contact" links are placeholders until I paste my real links.
const socials = [
  { id: 1, label: "GitHub", href: "https://github.com/NethanielAcebes", srcs: [dev("github")] },
  { id: 2, label: "LinkedIn", href: "#contact", srcs: [dev("linkedin"), si("linkedin", "0A66C2")] },
  { id: 3, label: "Personal Email", href: "mailto:your-email@example.com", mail: true, srcs: [] },
  { id: 4, label: "School Email", href: "mailto:your-school-email@example.com", mail: true, srcs: [] },
  { id: 5, label: "Facebook", href: "#contact", srcs: [dev("facebook"), si("facebook", "0866FF")] },
  { id: 6, label: "Instagram", href: "#contact", srcs: [dev("instagram"), si("instagram", "E4405F")] },
  { id: 7, label: "Spotify", href: "#contact", srcs: [si("spotify", "1DB954")] },
];

// Export the array so the Contact and Footer sections can use it.
export default socials;