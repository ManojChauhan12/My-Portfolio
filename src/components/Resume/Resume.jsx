import "./Resume.css";
import resume from "../../assets/resume.pdf";
import SectionTitle from "../ui/SectionTitle";
import Deco3D from "../ui/Deco3D";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";

export default function Resume() {
  return (
    <section id="resume" className="section resume" aria-labelledby="resume-title">
      <Deco3D kind="cube" side="left" size={112} top="8%" />
      <div className="container">
        <SectionTitle id="resume-title" eyebrow="Background">Resume</SectionTitle>

        <div className="resume-grid">
          <Reveal className="resume-copy">
            <p>
              Explore my resume to see how my academic journey, technical skills, and personal
              projects come together as I grow into a full stack developer and AI/ML engineer.
            </p>
            <p>
              It covers my education, projects, technical skills, certifications and achievements,
              all on a single page.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="card resume-card">
              <span className="resume-pdf" aria-hidden="true">PDF</span>
              <p>Take a look at my resume</p>
              <div className="resume-actions">
                <a href="#/resume" className="btn btn-primary" data-magnetic>
                  View resume <Icon name="arrow-right" size={18} />
                </a>
                <a href={resume} download="Manoj_Chauhan_Resume.pdf" className="btn btn-outline" data-magnetic>
                  <Icon name="download" size={18} /> Download
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
