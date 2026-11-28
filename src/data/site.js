// ─────────────────────────────────────────────────────────────
//  Edit this file to update your personal details everywhere.
// ─────────────────────────────────────────────────────────────
export const profile = {
  name: "Sabavat Manoj Chauhan",
  displayName: "S. Manoj Chauhan",
  shortName: "Manoj",
  initials: "MC",
  roles: ["Full Stack Developer", "AI/ML Engineer"],
  degree: "B.Tech AIML · NIT Kurukshetra",
  status: "Open to AI/ML & software roles",
  email: "onchauhan06@gmail.com",
  collegeEmail: "123108001@nitkkr.ac.in",
  phone: "+91 7207445406",
  phoneHref: "+917207445406",
  location: "Hyderabad, Telangana",
  github: "https://github.com/ManojChauhan12",
  githubHandle: "ManojChauhan12",
  linkedin: "https://www.linkedin.com/in/sabavat-manoj-chauhan/",
};

// Empty hrefs are simply not shown.
export const socials = [
  { label: "GitHub", icon: "github", href: profile.github },
  { label: "LinkedIn", icon: "linkedin", href: profile.linkedin },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "work", label: "My Work", href: "#/work", route: true },
  { id: "resume", label: "Resume", href: "#/resume", route: true },
];
