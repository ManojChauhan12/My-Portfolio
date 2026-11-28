import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../utils/scroll";

// A soft colour glow that trails the mouse (desktop / fine pointers only).
export default function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;

    const loop = () => {
      x += (tx - x) * 0.14; y += (ty - y) * 0.14;
      el.style.transform = `translate3d(${x - 220}px, ${y - 220}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!raf) { x = tx; y = ty; raf = requestAnimationFrame(loop); }
      el.classList.add("is-on");
    };
    const onLeave = () => {
      el.classList.remove("is-on");
      cancelAnimationFrame(raf); raf = 0;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}
