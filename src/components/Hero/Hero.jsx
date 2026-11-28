import "./Hero.css";
import avatar from "../../assets/profile.webp";
import reactIcon from "../../assets/skills/react.png";
import nodeIcon from "../../assets/skills/node.png";
import tfIcon from "../../assets/skills/tensorflow.png";
import pythonIcon from "../../assets/skills/python.svg";
import torchIcon from "../../assets/skills/pytorch.svg";
import mongoIcon from "../../assets/skills/mongodb.svg";
import AnchorLink from "../ui/AnchorLink";
import Icon from "../ui/Icon";
import SocialLinks from "../ui/SocialLinks";
import HeroNetwork from "../ui/HeroNetwork";
import useTypewriter from "../../hooks/useTypewriter";
import { profile } from "../../data/site";

// tech icons orbiting the portrait in 3D (light mode)
const ORBIT = [reactIcon, pythonIcon, nodeIcon, tfIcon, torchIcon, mongoIcon];

// --d = entrance delay in ms (staggered by CSS)
const d = (ms) => ({ "--d": ms });

export default function Hero() {
  const role = useTypewriter(profile.roles);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <HeroNetwork />
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="hero-status hero-in" style={d(100)}><span className="dot" aria-hidden="true" />{profile.status}</p>
          <p className="hero-hello hero-in" style={d(200)}>Hello, I&rsquo;m</p>
          <h1 id="hero-title" className="hero-name gradient-text">{profile.displayName}</h1>
          <p className="hero-role hero-in" style={d(480)} aria-hidden="true">
            <span>{role}</span>
            <span className="cursor">|</span>
          </p>
          <span className="sr-only">{profile.roles.join(" and ")}</span>
          <p className="hero-bio hero-in" style={d(580)}>
            {profile.degree.split(" · ")[0]} student at NIT Kurukshetra. I build full-stack web
            applications and AI-powered systems, from React and Node.js platforms to RAG chatbots
            and deep learning models.
          </p>
          <div className="hero-cta hero-in" style={d(680)}>
            <a href="#/work" className="btn btn-primary" data-magnetic>
              View my work <Icon name="arrow-right" size={18} />
            </a>
            <AnchorLink to="contact" className="btn btn-outline" data-magnetic>Connect with me</AnchorLink>
          </div>
          <SocialLinks className="hero-social hero-in" style={d(780)} />
        </div>

        <div className="hero-media hero-pop" style={d(350)}>
          <div className="hero-photo-wrap" data-tilt="10">
            <span className="hero-orbit" aria-hidden="true" />
            <div className="orbit3d" aria-hidden="true">
              <div className="orbit3d-spin">
                {ORBIT.map((src, i) => (
                  <span key={i} className="orbit3d-item" style={{ "--i": i }}>
                    <span className="orbit3d-tile"><img src={src} alt="" width="34" height="34" /></span>
                  </span>
                ))}
              </div>
            </div>
            <div className="hero-disc">
              <img
                className="hero-photo"
                src={avatar}
                alt={`Portrait of ${profile.displayName}`}
                width="960"
                height="960"
                fetchpriority="high"
                decoding="async"
              />
              <span className="hero-shine" aria-hidden="true" />
            </div>
            <span className="hero-badge hero-badge-a"><Icon name="server" size={16} /> Full Stack</span>
            <span className="hero-badge hero-badge-b"><Icon name="cpu" size={16} /> AI / ML</span>
          </div>
        </div>
      </div>
    </section>
  );
}
