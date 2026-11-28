import { useEffect, useRef } from "react";
import "./Scene3D.css";
import { prefersReducedMotion } from "../../utils/scroll";

// 3D backdrop (pastel glass in light mode, neon wireframe in dark mode): glassy cubes, gyroscopes, spheres and rings floating at different depths.
// Pure CSS 3D (no WebGL, no extra library). It tilts with the mouse and drifts as you scroll.
const FACES = [0, 1, 2, 3, 4, 5];
const OBJECTS = [
  { t: "cube", x: 5, y: 12, s: 78, z: -80, dur: 28, c1: "#ffb3e1", c2: "#c6aeff", d1: "#b415ff", d2: "#00e1be", d: 0 },
  { t: "cube", x: 89, y: 16, s: 58, z: 50, dur: 34, c1: "#9fd8ff", c2: "#c6aeff", d1: "#00e1be", d2: "#2b86ff", d: -6 },
  { t: "cube", x: 91, y: 66, s: 96, z: -140, dur: 40, c1: "#9af0d6", c2: "#8cc8ff", d1: "#df8908", d2: "#ff3cac", d: -12 },
  { t: "cube", x: 3, y: 70, s: 52, z: 70, dur: 24, c1: "#ffd08a", c2: "#ffb3e1", d1: "#ff3cac", d2: "#b415ff", d: -3 },
  { t: "cube", x: 47, y: 92, s: 42, z: 30, dur: 30, c1: "#c6aeff", c2: "#9fd8ff", d1: "#2b86ff", d2: "#00e1be", d: -9 },
  { t: "gyro", x: 13, y: 42, s: 118, z: -40, c1: "#ff8fd2", c2: "#8cc8ff", d1: "#00e1be", d2: "#b415ff", d: 0 },
  { t: "gyro", x: 80, y: 42, s: 96, z: -90, c1: "#8cc8ff", c2: "#9af0d6", d1: "#b415ff", d2: "#df8908", d: -5 },
  { t: "sphere", x: 24, y: 10, s: 46, z: 90, c1: "#ffe27a", c2: "#ff7a18", d1: "#df8908", d2: "#ff3cac", d: 0 },
  { t: "sphere", x: 70, y: 82, s: 60, z: 60, c1: "#9ffcf0", c2: "#2b86c5", d1: "#00e1be", d2: "#2b86ff", d: -3 },
  { t: "sphere", x: 56, y: 7, s: 30, z: 120, c1: "#ffb3e6", c2: "#b415ff", d1: "#ff3cac", d2: "#b415ff", d: -6 },
  { t: "ring", x: 33, y: 80, s: 84, z: -20, c1: "#c6aeff", d1: "#b415ff", d2: "#00e1be", d: -2 },
];

export default function Scene3D() {
  const pointer = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;
    const el = pointer.current;
    let raf = 0, x = 0, y = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--sx", `${((x / window.innerWidth - 0.5) * 16).toFixed(2)}deg`);
      el.style.setProperty("--sy", `${(-(y / window.innerHeight - 0.5) * 11).toFixed(2)}deg`);
    };
    const onMove = (e) => {
      x = e.clientX; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); document.removeEventListener("pointermove", onMove); };
  }, []);

  return (
    <div className="scene3d" aria-hidden="true">
      <div className="scene3d-pointer" ref={pointer}>
        <div className="scene3d-world">
          {OBJECTS.map((o, i) => (
            <div
              key={i}
              className={`s3d s3d-${o.t}`}
              style={{ "--x": o.x, "--y": o.y, "--s": o.s, "--z": o.z, "--dur": `${o.dur || 26}s`, "--c1": o.c1, "--c2": o.c2 || o.c1, "--d1": o.d1, "--d2": o.d2, "--d": `${o.d || 0}s` }}
            >
              {o.t === "cube" && FACES.map((f) => <i key={f} className={`f f${f}`} />)}
              {o.t === "gyro" && (<><i className="g g1" /><i className="g g2" /><i className="g g3" /></>)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
