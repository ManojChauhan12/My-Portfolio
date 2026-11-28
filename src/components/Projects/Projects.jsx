import { useEffect, useMemo, useRef, useState } from "react";
import "./Projects.css";
import SectionTitle from "../ui/SectionTitle";
import Deco3D from "../ui/Deco3D";
import Icon from "../ui/Icon";
import ProjectModal from "./ProjectModal";
import projects from "../../data/projects";

// Cards shown before "Show more", so the section stays short however many projects exist.
const PAGE = typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches ? 4 : 6;
const TAG_LIMIT = 3;

export default function Projects() {
  const categories = useMemo(() => ["All", ...new Set(projects.map((p) => p.category))], []);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const [open, setOpen] = useState(null);
  const invoker = useRef(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (filter === "All" || p.category === filter) &&
        (!q || [p.title, p.description, p.category, ...p.tags].join(" ").toLowerCase().includes(q))
    );
  }, [filter, query]);

  useEffect(() => setLimit(PAGE), [filter, query]);

  if (projects.length === 0) return null;

  const shown = matches.slice(0, limit);
  const remaining = matches.length - shown.length;
  const isFiltering = filter !== "All" || query.trim() !== "";
  const showSearch = projects.length > PAGE;
  const showCount = showSearch || isFiltering;

  const openProject = (p, el) => { invoker.current = el; setOpen(p); };
  const closeProject = () => {
    setOpen(null);
    requestAnimationFrame(() => invoker.current?.focus());
  };

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <Deco3D kind="gyro" side="right" size={124} top="3%" />
      <div className="container">
        <SectionTitle id="projects-title" eyebrow="My work">Projects</SectionTitle>

        {(categories.length > 2 || showSearch) && (
          <div className="ptoolbar">
            {categories.length > 2 && (
              <div className="pfilters" role="group" aria-label="Filter projects by category">
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`filter${filter === c ? " is-active" : ""}`}
                    aria-pressed={filter === c}
                    onClick={() => setFilter(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
            {showSearch && (
              <label className="psearch">
                <Icon name="search" size={18} />
                <span className="sr-only">Search projects</span>
                <input
                  type="search"
                  placeholder="Search projects or tech…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
            )}
          </div>
        )}

        {showCount && (
          <p className="pcount" role="status" aria-live="polite">
            Showing {shown.length} of {matches.length} project{matches.length === 1 ? "" : "s"}
          </p>
        )}

        {matches.length === 0 ? (
          <div className="pempty">
            <p>No projects match your search.</p>
            <button type="button" className="btn btn-sm btn-outline" onClick={() => { setFilter("All"); setQuery(""); }}>
              Clear filters
            </button>
          </div>
        ) : (
          <ul className="pgrid">
            {shown.map((p, i) => (
              <li key={p.title} className="pitem" style={{ "--i": i % PAGE }}>
                <article className="card pcard" data-tilt="5">
                  <div className="pcard-top">
                    <span className="pcard-icon"><Icon name={p.icon || "code"} size={20} /></span>
                    <span className="pcard-cat">{p.category}</span>
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="icon-btn pcard-repo"
                        aria-label={`${p.title} source code (opens in a new tab)`}
                      >
                        <Icon name="github" size={17} />
                      </a>
                    )}
                  </div>
                  <h3 className="pcard-title">
                    <button
                      type="button"
                      className="pcard-open"
                      aria-haspopup="dialog"
                      onClick={(e) => openProject(p, e.currentTarget)}
                    >
                      {p.title}
                    </button>
                  </h3>
                  <p className="pcard-desc">{p.description}</p>
                  <div className="pcard-foot">
                    <ul className="chips chips-sm" aria-label="Technologies used">
                      {p.tags.slice(0, TAG_LIMIT).map((t) => <li key={t}>{t}</li>)}
                      {p.tags.length > TAG_LIMIT && <li className="chip-more">+{p.tags.length - TAG_LIMIT}</li>}
                    </ul>
                    <span className="pcard-more" aria-hidden="true"><Icon name="arrow-right" size={18} /></span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}

        {matches.length > PAGE && (
          <div className="pmore">
            {remaining > 0 ? (
              <button type="button" className="btn btn-outline" onClick={() => setLimit((l) => l + PAGE)}>
                Show more <span className="pmore-n">{Math.min(PAGE, remaining)}</span>
                <span className="pmore-left">{remaining} left</span>
              </button>
            ) : (
              <button type="button" className="btn btn-outline" onClick={() => setLimit(PAGE)}>Show less</button>
            )}
          </div>
        )}
      </div>

      {open && <ProjectModal project={open} onClose={closeProject} />}
    </section>
  );
}
