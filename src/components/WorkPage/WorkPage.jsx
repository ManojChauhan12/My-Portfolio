import "./WorkPage.css";
import AnchorLink from "../ui/AnchorLink";
import Deco3D from "../ui/Deco3D";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";
import Ring from "../ui/Ring";
import CountUp from "../ui/CountUp";
import useScrollSpy from "../../hooks/useScrollSpy";
import { scrollToElement } from "../../utils/scroll";
import { highlights, education, certifications, coursework } from "../../data/education";

const SECTIONS = [
  { id: "w-highlights", label: "Highlights" },
  { id: "w-education", label: "Education" },
  { id: "w-credentials", label: "Certifications" },
  { id: "w-coursework", label: "Coursework" },
];
const IDS = SECTIONS.map((s) => s.id);

function Head({ id, eyebrow, title, children }) {
  return (
    <Reveal className="w-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id} className="w-title">{title}</h2>
      {children && <p>{children}</p>}
    </Reveal>
  );
}

function Marquee({ items, reverse = false }) {
  const set = (hidden) => (
    <ul className="marquee-set" aria-hidden={hidden || undefined}>
      {items.map((c) => <li key={c}><span aria-hidden="true" />{c}</li>)}
    </ul>
  );
  return (
    <div className={`marquee${reverse ? " is-reverse" : ""}`}>
      <div className="marquee-track">{set(false)}{set(true)}</div>
    </div>
  );
}

export default function WorkPage({ route }) {
  const active = useScrollSpy(IDS, route);
  const rowA = coursework.filter((_, i) => i % 2 === 0);
  const rowB = coursework.filter((_, i) => i % 2 === 1);

  return (
    <div className="work">
      {/* ───────── Page header ───────── */}
      <header className="work-hero">
        <div className="work-aurora" aria-hidden="true" />
        <Deco3D kind="cube" side="right" size={150} top="22%" />
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li><AnchorLink to="home">Home</AnchorLink></li>
              <li aria-current="page">My Work</li>
            </ol>
          </nav>
          <span className="eyebrow">Academics · Achievements · Credentials</span>
          <h1 className="work-title gradient-text">My Work</h1>
          <p className="work-lead">
            The numbers and milestones behind the projects: my academic record, problem-solving
            practice, achievements and certifications.
          </p>
          <div className="work-cta">
            <AnchorLink to="projects" className="btn btn-primary">
              Explore projects <Icon name="arrow-right" size={18} />
            </AnchorLink>
            <AnchorLink to="home" className="btn btn-outline">
              <Icon name="arrow-left" size={18} /> Back to portfolio
            </AnchorLink>
          </div>
        </div>
      </header>

      {/* ───────── Sticky in-page navigation ───────── */}
      <div className="subnav-wrap">
        <div className="container">
          <nav className="subnav" aria-label="On this page">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={active === s.id ? "is-active" : undefined}
                aria-current={active === s.id ? "true" : undefined}
                onClick={() => scrollToElement(s.id)}
              >
                {s.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* ───────── Highlights (bento grid) ───────── */}
      <section id="w-highlights" className="work-section" aria-labelledby="w-highlights-title">
        <div className="container">
          <Head id="w-highlights-title" eyebrow="At a glance" title="Highlights & achievements">
            Key numbers from my academics and competitive programming.
          </Head>

          <div className="bento">
            {highlights.map((h, i) => (
              <Reveal key={h.id} delay={i * 90} className={`bento-item is-${h.id}`}>
                <article className={`glass stat-card${h.ring ? " has-ring" : ""}`}>
                  {h.ring ? (
                    <Ring pct={h.ring} label={`${h.label}: ${h.end.toFixed(h.decimals || 0)}${h.suffix || ""}`}>
                      <strong className="ring-num gradient-text"><CountUp end={h.end} decimals={h.decimals} suffix={h.suffix} /></strong>
                      {h.unit && <small>{h.unit}</small>}
                    </Ring>
                  ) : (
                    <span className="stat-icon"><Icon name={h.icon} size={h.id === "leet" ? 34 : 28} /></span>
                  )}
                  <div className="stat-body">
                    {!h.ring && (
                      <strong className="stat-num gradient-text"><CountUp end={h.end} decimals={h.decimals} suffix={h.suffix} /></strong>
                    )}
                    <h3>{h.label}</h3>
                    <p>{h.note}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Education timeline ───────── */}
      <section id="w-education" className="work-section" aria-labelledby="w-education-title">
        <div className="container">
          <Head id="w-education-title" eyebrow="Where I studied" title="Education">
            From school to NIT Kurukshetra, with the score for every stage.
          </Head>

          <ol className="tl">
            {education.map((e, i) => (
              <Reveal as="li" key={e.degree} delay={i * 110} className="tl-item">
                <span className={`tl-dot${e.current ? " is-current" : ""}`} aria-hidden="true" />
                <article className="glass tl-card">
                  <Ring pct={e.gauge.pct} label={`${e.gauge.sub} ${e.gauge.text}`}>
                    <strong className="ring-num gradient-text">{e.gauge.text}</strong>
                    <small>{e.gauge.sub}</small>
                  </Ring>
                  <div className="tl-body">
                    <span className="tl-years">
                      {e.years}
                      {e.current && <em>Currently studying</em>}
                    </span>
                    <h3>{e.degree}</h3>
                    <p>{e.school}</p>
                    <strong className="tl-score">{e.score}</strong>
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── Certifications ───────── */}
      <section id="w-credentials" className="work-section" aria-labelledby="w-credentials-title">
        <div className="container">
          <Head id="w-credentials-title" eyebrow="Credentials" title="Certifications" />
          <ul className="certs">
            {certifications.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 100}>
                <article className="glass cert-card">
                  <span className="stat-icon"><Icon name="award" size={26} /></span>
                  <div>
                    <h3>{c.title}</h3>
                    <p>{c.issuer}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── Coursework marquee ───────── */}
      <section id="w-coursework" className="work-section" aria-labelledby="w-coursework-title">
        <div className="container">
          <Head id="w-coursework-title" eyebrow="What I've learned" title="Relevant coursework" />
        </div>
        <Reveal className="marquees">
          <Marquee items={rowA} />
          <Marquee items={rowB} reverse />
        </Reveal>
      </section>

      {/* ───────── Closing call-to-action ───────── */}
      <section className="work-section work-end" aria-label="Next steps">
        <div className="container">
          <Reveal className="glass end-card">
            <h2>Like what you see?</h2>
            <p>Have a look at the projects behind these numbers, or get in touch.</p>
            <div className="work-cta">
              <AnchorLink to="projects" className="btn btn-primary">See projects <Icon name="arrow-right" size={18} /></AnchorLink>
              <AnchorLink to="contact" className="btn btn-outline">Contact me</AnchorLink>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
