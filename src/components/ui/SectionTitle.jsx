import { Fragment } from "react";
import patternSrc from "../../assets/theme_pattern.svg";
import Reveal from "./Reveal";

export default function SectionTitle({ id, eyebrow, children }) {
  // Split plain-text titles into words so each one can animate in (text stays intact for screen readers).
  const words = typeof children === "string" ? children.split(" ") : null;
  return (
    <Reveal className="section-head">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <div className="section-title-wrap">
        <h2 id={id} className="section-title">
          {words
            ? words.map((w, i) => (
                <Fragment key={i}>
                  <span className="word" style={{ "--i": i }}>{w}</span>
                  {i < words.length - 1 ? " " : null}
                </Fragment>
              ))
            : children}
        </h2>
        <img src={patternSrc} alt="" aria-hidden="true" width="227" height="72" />
      </div>
    </Reveal>
  );
}
