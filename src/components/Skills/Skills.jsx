import "./Skills.css";
import SectionTitle from "../ui/SectionTitle";
import Deco3D from "../ui/Deco3D";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";
import { skills, skillGroups } from "../../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <Deco3D kind="cube" side="right" size={104} top="8%" />
      <div className="container">
        <SectionTitle id="skills-title" eyebrow="My toolbox">Skills &amp; Tools</SectionTitle>

        <ul className="skill-grid">
          {skills.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 7) * 60} className="skill-item" style={{ "--i": i }}>
              <div className="skill-icon">
                <img src={s.imageSrc} alt="" width="75" height="75" loading="lazy" decoding="async" />
              </div>
              <span>{s.title}</span>
            </Reveal>
          ))}
        </ul>

        <div className="group-grid">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 80}>
              <article className="card skill-group" data-tilt="5">
                <h3><Icon name={g.icon} size={20} />{g.title}</h3>
                <ul className="chips">
                  {g.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
