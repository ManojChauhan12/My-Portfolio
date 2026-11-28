export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Run a scroll action with smooth-scrolling temporarily disabled (used on page changes).
export function jump(action) {
  const root = document.documentElement;
  const prev = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  action();
  root.style.scrollBehavior = prev;
}

// Smooth-scroll to an element on the current page without touching the URL.
export function scrollToElement(id) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  return true;
}

// Scroll to a home-page section. If we're on another page (e.g. My Work), the section isn't
// mounted, so we switch the hash instead; App then renders the home page and jumps to it.
export function scrollToId(id) {
  if (!scrollToElement(id)) {
    window.location.hash = `#${id}`;
    return;
  }
  try {
    window.history.replaceState(null, "", `#${id}`);
  } catch {
    /* some sandboxed contexts block history changes; scrolling still worked */
  }
}
