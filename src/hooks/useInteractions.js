import { useEffect } from "react";
import { prefersReducedMotion } from "../utils/scroll";

// Global, delegated pointer effects (no per-component listeners):
//   [data-tilt="8"]   3D tilt toward the cursor + moving glare (--rx --ry --gx --gy)
//   [data-magnetic]   element drifts slightly toward the cursor (--mx --my)
// Only active for fine pointers (mouse/trackpad) and when motion is allowed.
export default function useInteractions() {
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;

    let tilt = null, mag = null, last = null, raf = 0;
    const clear = (el, props) => el && props.forEach((p) => el.style.removeProperty(p));
    const TILT_VARS = ["--rx", "--ry", "--gx", "--gy"];
    const MAG_VARS = ["--mx", "--my"];
    const clamp = (v, m) => Math.max(-m, Math.min(m, v));

    const apply = () => {
      raf = 0;
      if (!last) return;
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (last.clientX - r.left) / r.width;
        const py = (last.clientY - r.top) / r.height;
        const max = parseFloat(tilt.dataset.tilt) || 8;
        tilt.style.setProperty("--ry", `${clamp((px - 0.5) * 2 * max, max).toFixed(2)}deg`);
        tilt.style.setProperty("--rx", `${clamp((0.5 - py) * 2 * max, max).toFixed(2)}deg`);
        tilt.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        tilt.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      }
      if (mag) {
        const r = mag.getBoundingClientRect();
        mag.style.setProperty("--mx", `${clamp((last.clientX - (r.left + r.width / 2)) * 0.28, 10).toFixed(1)}px`);
        mag.style.setProperty("--my", `${clamp((last.clientY - (r.top + r.height / 2)) * 0.35, 8).toFixed(1)}px`);
      }
    };

    const onMove = (e) => {
      const t = e.target.closest ? e.target.closest("[data-tilt]") : null;
      const m = e.target.closest ? e.target.closest("[data-magnetic]") : null;
      if (t !== tilt) { clear(tilt, TILT_VARS); tilt = t; }
      if (m !== mag) { clear(mag, MAG_VARS); mag = m; }
      last = e;
      if ((tilt || mag) && !raf) raf = requestAnimationFrame(apply);
    };
    const reset = () => {
      clear(tilt, TILT_VARS); clear(mag, MAG_VARS);
      tilt = mag = null; last = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
    };
  }, []);
}
