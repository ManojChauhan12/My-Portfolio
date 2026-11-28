import "./Services.css";
import SectionTitle from "../ui/SectionTitle";
import Deco3D from "../ui/Deco3D";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";
import AnchorLink from "../ui/AnchorLink";
import services from "../../data/services";

export default function Services() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <Deco3D kind="gyro" side="left" size={130} top="4%" />
      <div className="container">
        <SectionTitle id="services-title" eyebrow="What I do">My Services</SectionTitle>

        <div className="services-grid">
          {services.map((s, i) => (
            <Reveal key={s.no} delay={i * 100}>
              <article className="card service-card" data-tilt="6">
                <div className="service-top">
                  <span className="service-icon"><Icon name={s.icon} size={26} /></span>
                  <span className="service-no" aria-hidden="true">{s.no}</span>
                </div>
                <h3 className="gradient-text">{s.name}</h3>
                <p>{s.desc}</p>
                <ul className="chips" aria-label="Related skills">
                  {s.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <AnchorLink to="contact" className="service-link">
                  Discuss this <Icon name="arrow-right" size={18} />
                </AnchorLink>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
