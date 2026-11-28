// Page-wide animated background: drifting colour blobs + floating shapes.
// Vivid in light mode (replaces the flat white), a faint wash in dark mode.
const SHAPES = [
  { t: "ring", x: 7, y: 16, s: 58, d: 0 },
  { t: "plus", x: 90, y: 11, s: 40, d: -4 },
  { t: "dot", x: 19, y: 72, s: 18, d: -2 },
  { t: "square", x: 79, y: 60, s: 46, d: -6 },
  { t: "ring", x: 93, y: 86, s: 74, d: -8 },
  { t: "dot", x: 58, y: 28, s: 14, d: -3 },
  { t: "plus", x: 5, y: 47, s: 34, d: -5 },
  { t: "square", x: 44, y: 88, s: 30, d: -9 },
];

export default function Ambient() {
  return (
    <div className="ambient" aria-hidden="true">
      <span className="blob b1" />
      <span className="blob b2" />
      <span className="blob b3" />
      <span className="blob b4" />
      <span className="blob b5" />
      {SHAPES.map((s, i) => (
        <span key={i} className={`shape shape-${s.t}`} style={{ "--x": s.x, "--y": s.y, "--s": s.s, "--d": s.d }} />
      ))}
    </div>
  );
}
