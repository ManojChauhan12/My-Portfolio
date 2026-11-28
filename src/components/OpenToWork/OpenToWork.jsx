import "./OpenToWork.css";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";
import AnchorLink from "../ui/AnchorLink";
import { profile } from "../../data/site";

export default function OpenToWork() {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="container">
        <Reveal className="cta-card" data-tilt="3">
          <span className="cta-icon"><Icon name="briefcase" size={30} /></span>
          <div className="cta-text">
            <h2 id="cta-title">Looking for an AI/ML or software engineer?</h2>
            <p>
              I&rsquo;m seeking AI/ML engineering, software development and applied AI roles where
              technical depth can drive impactful solutions.
            </p>
          </div>
          <div className="cta-actions">
            <AnchorLink to="contact" className="btn cta-btn" data-magnetic>Let&rsquo;s talk <Icon name="arrow-right" size={18} /></AnchorLink>
            <a className="btn cta-btn-outline" href={`mailto:${profile.email}`}>Email me</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
