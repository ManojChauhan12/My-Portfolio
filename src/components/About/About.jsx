import "./About.css";
import aboutImg from "../../assets/profile.webp";
import SectionTitle from "../ui/SectionTitle";
import Deco3D from "../ui/Deco3D";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";
import { profile } from "../../data/site";

const roles = [
  {
    icon: "server",
    title: "Full Stack Developer",
    text: "I design and ship complete web products: React and Redux frontends, Node.js and Express APIs, secure JWT authentication, and MongoDB or PostgreSQL data layers.",
    points: ["React · Redux · Tailwind CSS", "Node.js · Express · REST APIs", "MongoDB · PostgreSQL"],
  },
  {
    icon: "cpu",
    title: "AI / ML Engineer",
    text: "I train and evaluate deep learning models, and build generative AI applications with retrieval-augmented generation that give grounded, trustworthy answers.",
    points: ["PyTorch · TensorFlow · Keras", "NLP · LLMs · RAG · LangChain", "Hugging Face · FAISS · Streamlit"],
  },
];

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <Deco3D kind="cube" side="right" size={120} top="6%" />
      <div className="container">
        <SectionTitle id="about-title" eyebrow="Who I am">About me</SectionTitle>

        <div className="about-grid">
          <Reveal className="about-photo" variant="left">
            <div className="photo-frame parallax" data-tilt="7">
              <span className="photo-halo" aria-hidden="true" />
              <span className="photo-ring" aria-hidden="true" />
              <div className="photo-clip">
                <img src={aboutImg} alt={profile.displayName} width="960" height="960" loading="lazy" decoding="async" />
                <span className="photo-shine" aria-hidden="true" />
              </div>
              <span className="orb orb-a" aria-hidden="true" />
              <span className="orb orb-b" aria-hidden="true" />
              <span className="orb orb-c" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={80} className="about-copy" variant="right">
            <p>
              I&rsquo;m an Artificial Intelligence and Machine Learning undergraduate at the National
              Institute of Technology, Kurukshetra, with a strong foundation in machine learning, deep
              learning, NLP and generative AI, alongside real software development experience.
            </p>
            <p>
              I enjoy applying neural network architectures and modern frameworks to real-world
              problems, and turning them into polished products people can actually use. I&rsquo;m
              looking for AI/ML engineering, software development or applied AI roles where technical
              depth can drive impactful solutions.
            </p>
          </Reveal>
        </div>

        <div className="role-grid">
          {roles.map((r, i) => (
            <Reveal key={r.title} delay={i * 120} variant="zoom">
              <article className="card role-card" data-tilt="6">
                <span className="role-icon"><Icon name={r.icon} size={28} /></span>
                <h3 className="gradient-text">{r.title}</h3>
                <p>{r.text}</p>
                <ul className="role-points">
                  {r.points.map((p) => (
                    <li key={p}><Icon name="check" size={16} />{p}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
