import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Resume from "./components/Resume/Resume";
import OpenToWork from "./components/OpenToWork/OpenToWork";
import Contact from "./components/Contact/Contact";
import WorkPage from "./components/WorkPage/WorkPage";
import ResumePage from "./components/ResumePage/ResumePage";
import Preloader, { shouldShowIntro } from "./components/Preloader/Preloader";
import Footer from "./components/Footer/Footer";
import ScrollProgress from "./components/ui/ScrollProgress";
import BackToTop from "./components/ui/BackToTop";
import CursorGlow from "./components/ui/CursorGlow";
import Ambient from "./components/ui/Ambient";
import Scene3D from "./components/ui/Scene3D";
import useTheme from "./hooks/useTheme";
import useRoute from "./hooks/useRoute";
import useInteractions from "./hooks/useInteractions";
import { jump } from "./utils/scroll";

const TITLES = {
  home: "S. Manoj Chauhan | Full Stack Developer & AI/ML Engineer",
  work: "My Work | S. Manoj Chauhan",
  resume: "Resume | S. Manoj Chauhan",
};

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const route = useRoute();
  useInteractions();
  const firstRender = useRef(true);
  const [intro, setIntro] = useState(shouldShowIntro);
  const endIntro = useCallback(() => setIntro(false), []);

  // safety net: if the inline <head> script added the class but we decided not to show the intro
  useEffect(() => {
    if (!intro) document.documentElement.classList.remove("is-loading");
  }, [intro]);

  useEffect(() => {
    document.title = TITLES[route];
  }, [route]);

  // On every page change: jump (no smooth animation) to the requested section or the top.
  useLayoutEffect(() => {
    const isFirst = firstRender.current;
    firstRender.current = false;
    const id = decodeURIComponent(window.location.hash.slice(1));

    if (route === "home" && id && !id.startsWith("/")) {
      const el = document.getElementById(id);
      if (el) {
        jump(() => el.scrollIntoView({ block: "start" }));
        return;
      }
    }
    if (!isFirst) jump(() => window.scrollTo(0, 0));
  }, [route]);

  return (
    <>
      {intro && <Preloader onDone={endIntro} />}
      <div className="app-shell" inert={intro ? "" : undefined}>
      <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>
        Skip to content
      </a>
      <Ambient />
      <Scene3D />
      <CursorGlow />
      <ScrollProgress />
      <Navbar theme={theme} onToggleTheme={toggleTheme} route={route} />
      <main id="main" tabIndex={-1} key={route} className="page">
        {route === "work" ? (
          <WorkPage route={route} />
        ) : route === "resume" ? (
          <ResumePage route={route} />
        ) : (
          <>
            <Hero />
            <About />
            <Services />
            <Skills />
            <Projects />
            <Resume />
            <OpenToWork />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <BackToTop />
      </div>
      <SpeedInsights />
    </>
  );
}
