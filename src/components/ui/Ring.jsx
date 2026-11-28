// Circular gauge drawn with a conic-gradient. It animates from 0 to `pct`
// once an ancestor <Reveal> becomes visible (see WorkPage.css).
export default function Ring({ pct, size, children, label }) {
  const value = Math.max(0, Math.min(100, pct));
  return (
    <div
      className="ring-wrap"
      style={size ? { "--ring-size": `${size}px` } : undefined}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <div className="ring" style={{ "--target": value }} aria-hidden="true" />
      <div className="ring-center">{children}</div>
    </div>
  );
}
