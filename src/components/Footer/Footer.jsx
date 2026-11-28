import "./Footer.css";
import AnchorLink from "../ui/AnchorLink";
import SocialLinks from "../ui/SocialLinks";
import { navLinks, profile } from "../../data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-about">
            <AnchorLink to="home" className="footer-brand" aria-label="Back to top">
              <span className="nav-logo" aria-hidden="true">{profile.initials}</span>
              <span>{profile.name}</span>
            </AnchorLink>
            <p>
              Full stack developer and AI/ML engineer in the making, studying Artificial Intelligence
              &amp; Machine Learning at NIT Kurukshetra. Open to internships, collaborations and roles
              where I can learn, build and contribute. Let&rsquo;s build something great together!
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            <h2>Explore</h2>
            <ul>
              {navLinks.map((l) => (
                <li key={l.id}>{l.route ? <a href={l.href}>{l.label}</a> : <AnchorLink to={l.id}>{l.label}</AnchorLink>}</li>
              ))}
              <li><AnchorLink to="contact">Contact</AnchorLink></li>
            </ul>
          </nav>

          <div className="footer-connect">
            <h2>Connect</h2>
            <SocialLinks />
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {profile.displayName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
