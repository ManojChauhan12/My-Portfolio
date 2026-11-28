import { useEffect, useState } from "react";

// Returns the id of the section that currently crosses the middle of the viewport.
// `refreshKey` (e.g. the current route) re-attaches observers when the page content changes.
export default function useScrollSpy(ids, refreshKey = "") {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join("|");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const els = key.split("|").map((id) => document.getElementById(id)).filter(Boolean);
    if (els.length === 0) return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key, refreshKey]);

  return active;
}
