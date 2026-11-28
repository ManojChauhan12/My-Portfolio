import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "../utils/scroll";

const KEY = "theme";

const read = () => {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* storage unavailable (private mode etc.) */
  }
  return "dark";
};

export default function useTheme() {
  const [theme, setTheme] = useState(read);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#161513" : "#f5f0ff");
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  // The new theme "ripples" out from the toggle button (View Transitions API).
  // Browsers without it, or visitors preferring reduced motion, just switch instantly.
  const toggle = useCallback(
    (event) => {
      const next = theme === "dark" ? "light" : "dark";
      const apply = () => {
        flushSync(() => setTheme(next));
        document.documentElement.setAttribute("data-theme", next);
      };
      if (!document.startViewTransition || prefersReducedMotion()) {
        apply();
        return;
      }
      const btn = event && event.currentTarget && event.currentTarget.getBoundingClientRect
        ? event.currentTarget.getBoundingClientRect() : null;
      const x = btn ? btn.left + btn.width / 2 : window.innerWidth - 40;
      const y = btn ? btn.top + btn.height / 2 : 40;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const transition = document.startViewTransition(apply);
      transition.ready
        .then(() =>
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 700, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
          )
        )
        .catch(() => {});
    },
    [theme]
  );

  return [theme, toggle];
}
