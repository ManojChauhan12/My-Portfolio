import { useEffect, useRef, useState } from "react";
import "./Navbar.css";
import Icon from "../ui/Icon";
import AnchorLink from "../ui/AnchorLink";
import useScrollSpy from "../../hooks/useScrollSpy";
import { navLinks, profile } from "../../data/site";

// Route links (My Work, Resume) are also tracked: the home page has a #resume section that should light up its link.
const SECTION_IDS = ["home", ...navLinks.map((l) => l.id), "contact"];

export default function Navbar({ theme, onToggleTheme, route }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const suppressUntil = useRef(0);
  const toggleRef = useRef(null);
  const spy = useScrollSpy(SECTION_IDS, route);
  const active = route === "home" ? spy : route;

  // Smart header: slides away while scrolling down, returns on any upward scroll.
  // It stays put right after a link click / page change so the jump never hides it.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (performance.now() < suppressUntil.current) { last = y; setHidden(false); return; }
      const delta = y - last;
      if (Math.abs(delta) > 8) {
        setHidden(delta > 0 && y > 420);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    suppressUntil.current = performance.now() + 900;
    setHidden(false);
  }, [route]);

  // Drawer: close on Escape, lock page scroll while open.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the drawer if the window grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1061px)");
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = () => {
    suppressUntil.current = performance.now() + 1700;
    setHidden(false);
    setOpen(false);
  };

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}${hidden && !open && route === "home" ? " is-hidden" : ""}`}>
      <div className="container nav-inner">
        <AnchorLink to="home" className="nav-brand" aria-label={`${profile.name} - back to top`} onClick={close}>
          <span className="nav-logo" aria-hidden="true">{profile.initials}</span>
          <span className="nav-name">{profile.shortName}</span>
        </AnchorLink>

        <nav id="primary-nav" className={`nav-links${open ? " is-open" : ""}`} aria-label="Primary">
          <ul>
            {navLinks.map((l) =>
              l.route ? (
                <li key={l.id}>
                  <a
                    href={l.href}
                    onClick={close}
                    className={active === l.id ? "is-active" : undefined}
                    aria-current={route === l.id ? "page" : undefined}
                  >
                    {l.label}
                  </a>
                </li>
              ) : (
                <li key={l.id}>
                  <AnchorLink
                    to={l.id}
                    onClick={close}
                    className={active === l.id ? "is-active" : undefined}
                    aria-current={active === l.id ? "true" : undefined}
                  >
                    {l.label}
                  </AnchorLink>
                </li>
              )
            )}
            <li className="nav-contact-mobile">
              <AnchorLink
                to="contact"
                onClick={close}
                className={active === "contact" ? "is-active" : undefined}
                aria-current={active === "contact" ? "true" : undefined}
              >
                Contact
              </AnchorLink>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>
          <AnchorLink to="contact" className="btn btn-primary nav-cta" data-magnetic>Let&rsquo;s talk</AnchorLink>
          <button
            ref={toggleRef}
            type="button"
            className="icon-btn nav-toggle"
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>
      <div className={`nav-overlay${open ? " is-open" : ""}`} onClick={close} aria-hidden="true" />
    </header>
  );
}
