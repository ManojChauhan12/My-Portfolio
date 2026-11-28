import Icon from "./Icon";
import { profile, socials } from "../../data/site";

export default function SocialLinks({ className = "", style }) {
  const links = socials.filter((s) => s.href);
  return (
    <ul className={`social-links ${className}`.trim()} style={style}>
      <li>
        <a href={`mailto:${profile.email}`} aria-label="Send me an email" className="icon-btn">
          <Icon name="mail" />
        </a>
      </li>
      {links.map((s) => (
        <li key={s.label}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`} className="icon-btn">
            <Icon name={s.icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
