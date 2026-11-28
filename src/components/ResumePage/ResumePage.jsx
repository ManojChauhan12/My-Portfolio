import { useEffect, useState } from "react";
import "./ResumePage.css";
import resumePdf from "../../assets/resume.pdf";
import AnchorLink from "../ui/AnchorLink";
import Deco3D from "../ui/Deco3D";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";
import useScrollSpy from "../../hooks/useScrollSpy";
import { scrollToElement } from "../../utils/scroll";
import { profile } from "../../data/site";
import {
  summary, resumeEducation, resumeProjects, resumeSkills, resumeCertifications, resumeAchievements,
} from "../../data/resume";

const FILE = "Manoj_Chauhan_Resume.pdf";
const SECTIONS = [
  { id: "r-summary", label: "Summary" },
  { id: "r-education", label: "Education" },
  { id: "r-projects", label: "Projects" },
  { id: "r-skills", label: "Skills" },
  { id: "r-credentials", label: "Credentials" },
];
const IDS = SECTIONS.map((s) => s.id);
const NUM = /(\d+(?:[.,]\d+)*(?:\+|%|\/\d+)?)/g;

// Numbers in a bullet get an animated highlighter sweep.
function Marked({ text }) {
  return text.split(NUM).map((part, i) =>
    i % 2 ? <mark key={i} className="mark">{part}</mark> : part
  );
}

function Sec({ id, title, delay = 0, className = "", children }) {
  return (
    <Reveal as="section" id={id} delay={delay} className={`rsec ${className}`.trim()} aria-labelledby={`${id}-t`}>
      <h3 id={`${id}-t`} className="rsec-title"><span>{title}</span></h3>
      {children}
    </Reveal>
  );
}

function Chips({ items }) {
  return (
    <ul className="chips rchips">
      {items.map((it, i) => <li key={it} style={{ "--i": i }}>{it}</li>)}
    </ul>
  );
}

function PdfView() {
  return (
    <section className="rp-pdf container" role="tabpanel" id="panel-pdf" aria-labelledby="tab-pdf">
      <div className="pdf">
        <div className="pdf-chrome">
          <span className="dots" aria-hidden="true"><i /><i /><i /></span>
          <em>{FILE}</em>
          <a href={resumePdf} download={FILE} className="pdf-dl"><Icon name="download" size={16} /> Download</a>
        </div>
        <object className="pdf-object" data={`${resumePdf}#view=FitH`} type="application/pdf" aria-label="Resume PDF preview">
          <div className="pdf-fallback">
            <p>Your browser can&rsquo;t preview PDFs inline.</p>
            <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Open PDF <Icon name="external-link" size={18} /></a>
          </div>
        </object>
        <div className="pdf-fallback pdf-mobile">
          <span className="resume-pdf" aria-hidden="true">PDF</span>
          <p>PDF previews work best on a larger screen.</p>
          <div className="rp-actions">
            <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Open PDF <Icon name="external-link" size={18} /></a>
            <a href={resumePdf} download={FILE} className="btn btn-outline"><Icon name="download" size={18} /> Download</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ResumePage({ route }) {
  const [view, setView] = useState("designed"); // "designed" | "pdf"
  const spy = useScrollSpy(IDS, `${route}-${view}`);
  // On desktop the side-column sections sit beside the main ones, so scroll tracking alone is
  // ambiguous: a clicked chip stays selected until the visitor scrolls on their own.
  const [pinned, setPinned] = useState(null);
  const active = pinned || spy;

  useEffect(() => {
    if (!pinned) return undefined;
    const release = () => setPinned(null);
    const events = ["wheel", "touchmove", "keydown"];
    events.forEach((e) => window.addEventListener(e, release, { passive: true, once: true }));
    return () => events.forEach((e) => window.removeEventListener(e, release));
  }, [pinned]);

  const print = () => {
    setView("designed");
    setTimeout(() => window.print(), 250);
  };

  return (
    <div className="rp">
      {/* ───────── header ───────── */}
      <header className="rp-hero">
        <div className="rp-aurora" aria-hidden="true" />
        <Deco3D kind="gyro" side="right" size={150} top="20%" />
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li><AnchorLink to="home">Home</AnchorLink></li>
              <li aria-current="page">Resume</li>
            </ol>
          </nav>
          <span className="eyebrow">Curriculum vitae</span>
          <h1 className="rp-title gradient-text">Resume</h1>
          <p className="rp-lead">
            Everything on one page: education, projects, skills and credentials. Read it here,
            preview the original PDF, or take a copy with you.
          </p>
          <div className="rp-actions">
            <a href={resumePdf} download={FILE} className="btn btn-primary" data-magnetic>
              <Icon name="download" size={18} /> Download PDF
            </a>
            <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="btn btn-outline" data-magnetic>
              Open in new tab <Icon name="external-link" size={18} />
            </a>
            <button type="button" className="btn btn-outline" onClick={print} data-magnetic>Print</button>
          </div>
        </div>
      </header>

      {/* ───────── sticky control bar ───────── */}
      <div className="rp-bar">
        <div className="container rp-bar-in">
          <div className="rp-switch" role="tablist" aria-label="Resume view" data-view={view}>
            <span className="pill" aria-hidden="true" />
            <button type="button" role="tab" id="tab-designed" aria-selected={view === "designed"} aria-controls="panel-designed" onClick={() => setView("designed")}>
              Designed view
            </button>
            <button type="button" role="tab" id="tab-pdf" aria-selected={view === "pdf"} aria-controls="panel-pdf" onClick={() => setView("pdf")}>
              PDF view
            </button>
          </div>
          {view === "designed" && (
            <nav className="rp-subnav" aria-label="On this page">
              {SECTIONS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={active === s.id ? "is-active" : undefined}
                  aria-current={active === s.id ? "true" : undefined}
                  onClick={() => { setPinned(s.id); scrollToElement(s.id); }}
                >
                  {s.label}
                </button>
              ))}
            </nav>
          )}
        </div>
      </div>

      {view === "pdf" ? (
        <PdfView />
      ) : (
        <div className="container rp-body" role="tabpanel" id="panel-designed" aria-labelledby="tab-designed">
          <article className="paper" data-tilt="2">
            <header className="paper-head">
              <div>
                <h2 className="paper-name gradient-text">{profile.name}</h2>
                <p className="paper-sub">B.Tech &middot; Artificial Intelligence &amp; Machine Learning</p>
                <p className="paper-sub">National Institute of Technology, Kurukshetra</p>
              </div>
              <ul className="paper-contact">
                <li><Icon name="phone" size={16} /><a href={`tel:${profile.phoneHref}`}>{profile.phone}</a></li>
                <li><Icon name="mail" size={16} /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
                <li><Icon name="github" size={16} /><a href={profile.github} target="_blank" rel="noopener noreferrer">{profile.githubHandle}</a></li>
                <li><Icon name="linkedin" size={16} /><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">{profile.name}</a></li>
              </ul>
            </header>

            <div className="paper-grid">
              <div className="paper-main">
                <Sec id="r-summary" title="Summary"><p className="r-summary">{summary}</p></Sec>

                <Sec id="r-education" title="Education">
                  <ul className="r-edu">
                    {resumeEducation.map((e) => (
                      <li key={e.degree}>
                        <span className="r-years">{e.years}</span>
                        <div>
                          <h4>{e.degree}</h4>
                          <p>{e.school}</p>
                        </div>
                        <strong className="gradient-text">{e.score}</strong>
                      </li>
                    ))}
                  </ul>
                </Sec>

                <Sec id="r-projects" title="Projects">
                  <div className="r-projects">
                    {resumeProjects.map((p, n) => (
                      <article key={p.title} className="r-proj" style={{ "--n": n }}>
                        <header>
                          <h4>{p.title}</h4>
                          {p.repo && (
                            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="r-gh">
                              <Icon name="github" size={15} /> GitHub
                            </a>
                          )}
                        </header>
                        <p className="r-stack"><b>Tools &amp; Technologies:</b> {p.stack.join(", ")}</p>
                        <ul className="r-bullets">
                          {p.bullets.map((b, i) => (
                            <li key={i} style={{ "--i": i }}><Marked text={b} /></li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </Sec>
              </div>

              <aside className="paper-side">
                <Sec id="r-skills" title="Technical Skills" delay={80}>
                  <div className="r-skills">
                    {resumeSkills.map((g) => (
                      <div key={g.title}>
                        <h4>{g.title}</h4>
                        <Chips items={g.items} />
                      </div>
                    ))}
                  </div>
                </Sec>

                <Sec id="r-credentials" title="Certifications" delay={120}>
                  <ul className="r-list">
                    {resumeCertifications.map((c) => (
                      <li key={c.title}><Icon name="award" size={18} /><span>{c.title} &ndash; {c.issuer}</span></li>
                    ))}
                  </ul>
                  <h3 className="rsec-title rsec-sub"><span>Achievements</span></h3>
                  <ul className="r-list">
                    {resumeAchievements.map((a) => (
                      <li key={a.label}><Icon name="check" size={18} /><span><b>{a.label}:</b> <Marked text={a.text} /></span></li>
                    ))}
                  </ul>
                </Sec>
              </aside>
            </div>
          </article>

          <Reveal className="rp-end">
            <h2>Want the original?</h2>
            <div className="rp-actions">
              <a href={resumePdf} download={FILE} className="btn btn-primary" data-magnetic><Icon name="download" size={18} /> Download PDF</a>
              <AnchorLink to="contact" className="btn btn-outline" data-magnetic>Get in touch</AnchorLink>
            </div>
          </Reveal>
        </div>
      )}
    </div>
  );
}
