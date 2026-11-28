import { useEffect, useRef } from "react";
import Icon from "../ui/Icon";

// Full project details in a native <dialog>: built-in focus trap, Esc to close, inert background.
export default function ProjectModal({ project: p, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return undefined;
    if (!dlg.open) dlg.showModal();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="pmodal"
      aria-labelledby="pm-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) close(); }}
    >
      <div className="pm-inner">
        <header className="pm-head">
          <span className="pm-icon"><Icon name={p.icon || "code"} size={26} /></span>
          <div>
            <span className="pm-cat">{p.category}</span>
            <h3 id="pm-title">{p.title}</h3>
          </div>
          <button type="button" className="icon-btn pm-close" onClick={close} aria-label="Close project details">
            <Icon name="x" />
          </button>
        </header>

        <div className="pm-body">
          <p className="pm-desc">{p.description}</p>

          {p.metrics && (
            <dl className="metrics">
              {p.metrics.map((m) => (
                <div key={m.label} className="metric">
                  <dt>{m.label}</dt>
                  <dd className="gradient-text">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {p.note && <p className="project-note">{p.note}</p>}

          {p.highlights && (
            <>
              <h4 className="pm-sub">Highlights</h4>
              <ul className="highlights">
                {p.highlights.map((h) => (
                  <li key={h}><Icon name="check" size={16} /><span>{h}</span></li>
                ))}
              </ul>
            </>
          )}

          <h4 className="pm-sub">Tech stack</h4>
          <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>

        {(p.live || p.repo) && (
          <footer className="pm-foot">
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-primary">
                Live demo <Icon name="external-link" size={16} />
              </a>
            )}
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline">
                <Icon name="github" size={16} /> View code
              </a>
            )}
          </footer>
        )}
      </div>
    </dialog>
  );
}
