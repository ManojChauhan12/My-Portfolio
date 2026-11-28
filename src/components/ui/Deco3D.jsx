import "./Deco3D.css";

// A rotating 3D object that sits in the margin of a section. Where supported it spins as the section scrolls
// past (scroll-driven animation); elsewhere it turns slowly on its own. Works in both themes.
const FACES = [0, 1, 2, 3, 4, 5];

export default function Deco3D({ kind = "cube", side = "right", size = 110, top = "10%" }) {
  return (
    <div className={`deco3d deco-${side}`} style={{ "--ds": `${size}px`, "--dt": top }} aria-hidden="true">
      <div className={`dobj dobj-${kind}`}>
        {kind === "cube" && FACES.map((f) => <i key={f} className={`f f${f}`} />)}
        {kind === "gyro" && (<><i className="g g1" /><i className="g g2" /><i className="g g3" /></>)}
      </div>
    </div>
  );
}
