import { useEffect, useState } from "react";

// Tiny hash router: "#/work" = My Work page, "#/resume" = Resume page, anything else = home.
// Hash routing works on any static host (Netlify, GitHub Pages, S3...) with zero server config.
const read = () => {
  const h = window.location.hash;
  if (h.startsWith("#/work")) return "work";
  if (h.startsWith("#/resume")) return "resume";
  return "home";
};

export default function useRoute() {
  const [route, setRoute] = useState(read);

  useEffect(() => {
    const sync = () => setRoute(read());
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  return route;
}
