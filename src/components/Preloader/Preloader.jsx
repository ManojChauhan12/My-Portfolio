import { useCallback, useEffect, useRef, useState } from "react";
import "./Preloader.css";
import avatar from "../../assets/profile.webp";
import Icon from "../ui/Icon";
import { profile } from "../../data/site";
import { prefersReducedMotion } from "../../utils/scroll";
import { createIntroAudio } from "./audio";

const SEEN_KEY = "introSeen";
const MUTE_KEY = "introMuted";
const DURATION_MS = 7000;     // how long the loading bar takes (it also waits for the real page to be ready)
const MAX_WAIT_MS = 12000;    // never block the page longer than this waiting for assets
const FINALE_MS = 1000;       // "LEVEL START" hold before the curtains open
const EXIT_MS = 1700;         // curtain-open duration
const EXIT_SKIP_MS = 1100;    // quicker exit when the visitor skips

// Show the intro once per browser session, never for deep links or reduced-motion visitors.
export function shouldShowIntro() {
  try {
    if (sessionStorage.getItem(SEEN_KEY)) return false;
  } catch {
    /* storage unavailable: just show it */
  }
  return !window.location.hash && !prefersReducedMotion();
}

// Status line under the title (the animated dots after it make "Loading...").
const STAGES = [
  [0, "Initializing engine"],
  [16, "Loading assets"],
  [36, "Compiling shaders"],
  [56, "Training neural nets"],
  [76, "Spawning world"],
  [92, "Loading"],
];

// time fraction -> progress. The flat parts are the "hitches" every real game loader has.
const CURVE = [[0, 0], [0.1, 0.14], [0.2, 0.2], [0.42, 0.5], [0.5, 0.5], [0.72, 0.84], [0.8, 0.84], [1, 1]];
const curve = (x) => {
  for (let i = 1; i < CURVE.length; i++) {
    if (x <= CURVE[i][0]) {
      const [x0, y0] = CURVE[i - 1];
      const [x1, y1] = CURVE[i];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0 || 1);
    }
  }
  return 1;
};

const GLITCH_AT = [900, 3300, 5600]; // ms after START

// decorative "data stream" columns (random hex, purely visual)
const hex = () => `0x${Math.floor(Math.random() * 65536).toString(16).toUpperCase().padStart(4, "0")}`;
const STREAM_L = Array.from({ length: 44 }, hex);
const STREAM_R = Array.from({ length: 44 }, hex);
const BARS = Array.from({ length: 22 }, (_, i) => ({ i, d: 0.55 + ((i * 37) % 9) / 10 }));
const FACES = [0, 1, 2, 3, 4, 5];
const TUNNEL = Array.from({ length: 14 }, (_, i) => i);

function Monogram({ gid }) {
  return (
    <svg viewBox="0 0 200 200" className="pl-svg" aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#df8908" />
          <stop offset="0.55" stopColor="#c43cff" />
          <stop offset="1" stopColor="#00e1be" />
        </linearGradient>
      </defs>
      <circle className="pl-track" cx="100" cy="100" r="88" />
      <circle className="pl-ring pl-glow" cx="100" cy="100" r="88" pathLength="100" transform="rotate(-90 100 100)" stroke={`url(#${gid})`} />
      <circle className="pl-ring" cx="100" cy="100" r="88" pathLength="100" transform="rotate(-90 100 100)" stroke={`url(#${gid})`} />
      <circle className="pl-orbit" cx="100" cy="100" r="97" />
      <circle className="pl-ticks" cx="100" cy="100" r="78" />
      <circle className="pl-arcs" cx="100" cy="100" r="106" />
      <g className="pl-mono pl-glow" transform="translate(-6 0)" stroke={`url(#${gid})`}>
        <path className="m" pathLength="1" d="M52 128 V72 L76 104 L100 72 V128" />
        <path className="c" pathLength="1" d="M155 84 A28 28 0 1 0 155 116" />
      </g>
      <g className="pl-mono" transform="translate(-6 0)" stroke={`url(#${gid})`}>
        <path className="m" pathLength="1" d="M52 128 V72 L76 104 L100 72 V128" />
        <path className="c" pathLength="1" d="M155 84 A28 28 0 1 0 155 116" />
      </g>
    </svg>
  );
}

function Cube({ className }) {
  return (
    <div className={`pl-cube ${className}`}>
      {FACES.map((f) => <i key={f} className={`f f${f}`} />)}
    </div>
  );
}

export default function Preloader({ onDone }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const startBtnRef = useRef(null);
  const audioRef = useRef(null);
  const startedAt = useRef(0);
  const skippedRef = useRef(false);
  const warpRef = useRef(0.35);
  const mutedRef = useRef(false);
  const [stage, setStage] = useState("gate"); // "gate" (press START) -> "loading"
  const [isFs, setIsFs] = useState(false);
  const fsSupported = typeof document !== "undefined" && Boolean(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  const [muted, setMuted] = useState(() => {
    try { return sessionStorage.getItem(MUTE_KEY) === "1"; } catch { return false; }
  });
  mutedRef.current = muted;

  /* ───────── START (first user gesture: this is what allows sound) ───────── */
  const begin = useCallback(() => {
    if (startedAt.current) return;
    startedAt.current = performance.now();
    const audio = createIntroAudio(mutedRef.current);
    audioRef.current = audio;
    if (audio) {
      audio.resume();
      audio.start();
      audio.startMusic();
    }
    setStage("loading");
  }, []);

  const skip = useCallback(() => {
    skippedRef.current = true;
    if (!startedAt.current) {
      startedAt.current = performance.now();
      setStage("loading");
    }
  }, []);

  const toggleMute = useCallback(() => {
    const next = !mutedRef.current;
    setMuted(next);
    try { sessionStorage.setItem(MUTE_KEY, next ? "1" : "0"); } catch { /* ignore */ }
    if (audioRef.current) audioRef.current.setMuted(next);
  }, []);

  useEffect(() => { if (audioRef.current) audioRef.current.setMuted(muted); }, [muted]);

  /* ───────── browser fullscreen (user-initiated) ───────── */
  const toggleFullscreen = useCallback(() => {
    const el = rootRef.current;
    const active = document.fullscreenElement || document.webkitFullscreenElement;
    try {
      if (active) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else (el.requestFullscreen || el.webkitRequestFullscreen).call(el, { navigationUI: "hide" });
    } catch { /* fullscreen not allowed here: ignore */ }
  }, []);
  useEffect(() => {
    const sync = () => setIsFs(Boolean(document.fullscreenElement || document.webkitFullscreenElement));
    document.addEventListener("fullscreenchange", sync);
    document.addEventListener("webkitfullscreenchange", sync);
    return () => {
      document.removeEventListener("fullscreenchange", sync);
      document.removeEventListener("webkitfullscreenchange", sync);
      // never leave the visitor stuck in fullscreen once the intro is over
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    };
  }, []);

  /* ───────── title screen: keyboard + focus ───────── */
  useEffect(() => {
    document.documentElement.classList.add("is-loading");
    rootRef.current.focus({ preventScroll: true });
    if (stage === "gate" && startBtnRef.current) startBtnRef.current.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === "Escape") skip();
      else if ((e.key === "f" || e.key === "F") && fsSupported) toggleFullscreen();
      else if (stage === "gate" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        begin();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stage, begin, skip, toggleFullscreen, fsSupported]);

  /* ───────── warp-speed starfield (runs from the very first frame) ───────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, raf = 0, speed = 0.35, stars = [];
    let last = performance.now();
    const mk = (init) => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: init ? Math.random() * 0.95 + 0.05 : 1, hue: Math.random() < 0.55 ? 280 : 170 });
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.min(260, Math.round((w * h) / 5600)) }, () => mk(true));
    };
    const frame = (now) => {
      const dt = Math.max(0, Math.min(now - last, 64));
      last = now;
      speed += (warpRef.current - speed) * (1 - Math.exp(-dt / 280));
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2, f = Math.max(w, h) * 0.42;
      for (const s of stars) {
        const pz = s.z;
        s.z -= (speed * dt) / 2600;
        if (s.z <= 0.02) { Object.assign(s, mk(false)); continue; }
        const x0 = cx + (s.x / pz) * f, y0 = cy + (s.y / pz) * f;
        const x1 = cx + (s.x / s.z) * f, y1 = cy + (s.y / s.z) * f;
        if (x1 < -50 || x1 > w + 50 || y1 < -50 || y1 > h + 50) { Object.assign(s, mk(false)); continue; }
        const a = Math.min(1, (1 - s.z) * 1.3);
        ctx.strokeStyle = `hsla(${s.hue}, 90%, 78%, ${a})`;
        ctx.lineWidth = (1 - s.z) * 2.2 + 0.4;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      }
      raf = requestAnimationFrame(frame);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  /* ───────── the loading sequence ───────── */
  useEffect(() => {
    if (stage !== "loading") return undefined;
    const root = rootRef.current;
    const html = document.documentElement;
    const $ = (sel) => root.querySelector(sel);
    const pctEl = $("[data-pct]"), barEl = $("[data-bar]"), stageEl = $("[data-stage-text]");
    const fpsEl = $("[data-fps]"), timeEl = $("[data-time]"), titleEl = $("[data-title]");
    const audio = audioRef.current;
    const timers = [];
    const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };

    const start = startedAt.current;
    let raf = 0, last = performance.now(), p = 0, ready = false, finale = false, exiting = false;
    let lastStageIdx = -1, lastTick = -1, frames = 0, fpsClock = performance.now();
    const firedGlitch = new Set();

    // "Ready" = page fully loaded, fonts resolved and the portrait decoded (or a safety timeout).
    const pageLoaded = new Promise((res) => {
      if (document.readyState === "complete") res();
      else window.addEventListener("load", res, { once: true });
    });
    const img = new Image();
    img.src = avatar;
    Promise.race([
      Promise.all([
        pageLoaded,
        document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => {}) : Promise.resolve(),
        img.decode ? img.decode().catch(() => {}) : Promise.resolve(),
      ]),
      new Promise((res) => setTimeout(res, MAX_WAIT_MS)),
    ]).then(() => { ready = true; });

    const exit = () => {
      if (exiting) return;
      exiting = true;
      root.classList.add("is-exit");
      if (skippedRef.current) root.classList.add("is-skip");
      html.classList.remove("is-loading"); // hero entrance animations start as the curtains open
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
      if (audio && !skippedRef.current) audio.whoosh();
      later(() => {
        try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* ignore */ }
        if (audio) audio.close();
        onDone();
      }, skippedRef.current ? EXIT_SKIP_MS : EXIT_MS);
    };

    const startFinale = () => {
      if (finale) return;
      finale = true;
      pctEl.textContent = "100";
      barEl.style.transform = "scaleX(1)";
      root.style.setProperty("--off", "0");
      if (skippedRef.current) { if (audio) audio.stopMusic(0.25); exit(); return; }
      root.classList.add("is-finale");
      warpRef.current = 16;
      if (audio) { audio.stopMusic(1.6); audio.finale(); }
      later(exit, FINALE_MS + 650); // riser (0.75s) leads into the hit
    };

    const paint = (elapsed) => {
      const pct = Math.min(100, Math.max(0, Math.round(p * 100)));
      pctEl.textContent = String(pct).padStart(3, "0");
      barEl.style.transform = `scaleX(${p})`;
      root.style.setProperty("--off", String(100 - p * 100));

      let si = 0;
      STAGES.forEach(([at], i) => { if (pct >= at) si = i; });
      if (si !== lastStageIdx) { lastStageIdx = si; stageEl.textContent = STAGES[si][1]; }

      const tickIdx = Math.floor(p * 25);
      if (tickIdx > lastTick) { lastTick = tickIdx; if (audio) audio.tick(tickIdx); }
      if (audio) audio.setIntensity(p);
      if (!finale) warpRef.current = 0.45 + p * 2.4;

      GLITCH_AT.forEach((ms, i) => {
        if (elapsed >= ms && !firedGlitch.has(i)) {
          firedGlitch.add(i);
          titleEl.classList.add("is-glitch");
          later(() => titleEl.classList.remove("is-glitch"), 520);
          if (audio) audio.glitch();
        }
      });

      const sec = Math.floor(elapsed / 1000);
      timeEl.textContent = `T+${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
    };

    const tick = (now) => {
      const dt = Math.max(0, Math.min(now - last, 100)); // the first rAF timestamp can predate `last`
      last = now;
      frames += 1;
      if (now - fpsClock >= 500) {
        fpsEl.textContent = `FPS ${Math.round((frames * 1000) / (now - fpsClock))}`;
        frames = 0; fpsClock = now;
      }
      const skipped = skippedRef.current;
      const elapsed = Math.max(0, now - start);
      const base = Math.min(elapsed / DURATION_MS, 1);
      const target = skipped ? 1 : ready ? curve(base) : Math.min(curve(base), 0.94);
      p += (target - p) * (1 - Math.exp(-dt / (skipped ? 55 : 90)));
      p = Math.min(1, Math.max(0, p));
      if (target - p < 0.0006) p = target;
      paint(elapsed);
      if (p >= 0.9995 && (ready || skipped)) startFinale();
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      html.classList.remove("is-loading");
    };
  }, [stage, onDone]);

  return (
    <div className="pl" ref={rootRef} tabIndex={-1} data-stage={stage} data-muted={muted ? "" : undefined} role="dialog" aria-label="Portfolio intro">
      <span className="sr-only">Loading portfolio. Press Enter to start, or Escape to skip.</span>

      {/* curtains (solid, revealed when the scene fades out) */}
      <div className="pl-door pl-door-l" aria-hidden="true" />
      <div className="pl-door pl-door-r" aria-hidden="true" />
      <span className="pl-seam" aria-hidden="true" />

      {/* space scene */}
      <div className="pl-bg" aria-hidden="true">
        <span className="pl-blob a" /><span className="pl-blob b" /><span className="pl-blob c" />
        <div className="pl-tunnel">{TUNNEL.map((i) => <i key={i} style={{ "--i": i }} />)}</div>
        <canvas ref={canvasRef} className="pl-stars" />
      </div>
      <div className="pl-crt" aria-hidden="true" />
      <div className="pl-vig" aria-hidden="true" />
      <i className="pl-corner tl" aria-hidden="true" /><i className="pl-corner tr" aria-hidden="true" />
      <i className="pl-corner bl" aria-hidden="true" /><i className="pl-corner br" aria-hidden="true" />

      {/* decorative data streams */}
      <div className="pl-stream l" aria-hidden="true"><div>{[...STREAM_L, ...STREAM_L].map((t, i) => <span key={i}>{t}</span>)}</div></div>
      <div className="pl-stream r" aria-hidden="true"><div>{[...STREAM_R, ...STREAM_R].map((t, i) => <span key={i}>{t}</span>)}</div></div>

      <div className="pl-sysl" aria-hidden="true">PORTFOLIO.EXE <b>·</b> BUILD 7.0</div>
      <div className="pl-sysr" aria-hidden="true"><span data-fps>FPS --</span><span data-time>T+00:00</span></div>

      <div className="pl-tools">
        <button type="button" className="pl-btn" onClick={toggleMute} aria-pressed={muted} aria-label={muted ? "Turn sound on" : "Turn sound off"}>
          <Icon name={muted ? "volume-off" : "volume"} size={16} /> <span>{muted ? "Sound off" : "Sound on"}</span>
        </button>
        {fsSupported && (
          <button type="button" className="pl-btn" onClick={toggleFullscreen} aria-pressed={isFs} aria-label={isFs ? "Exit full screen" : "Enter full screen"}>
            <Icon name={isFs ? "minimize" : "maximize"} size={16} /> <span>{isFs ? "Exit full screen" : "Full screen"}</span>
          </button>
        )}
        <button type="button" className="pl-btn" onClick={skip}>Skip intro</button>
      </div>

      {/* main stage: 3D reactor + logo + title */}
      <div className="pl-stage">
        <div className="pl-center">
          <div className="pl-logo">
            <span className="pl-radar" aria-hidden="true" />
            <div className="pl-holo" aria-hidden="true">
              <Cube className="c1" />
              <Cube className="c2" />
            </div>
            <span className="pl-pulse" /><span className="pl-pulse" /><span className="pl-pulse" />
            <Monogram gid="pl-g" />
          </div>
          <h1 className="pl-title" data-title data-text={profile.displayName.toUpperCase()}>{profile.displayName.toUpperCase()}</h1>
          <p className="pl-roles"><span>Full Stack Developer</span><i /><span>AI / ML Engineer</span></p>

          {/* shown before START */}
          <div className="pl-gateui">
            <button ref={startBtnRef} type="button" className="pl-start" onClick={begin}>
              <Icon name="play" size={18} /> START
            </button>
            <p className="pl-hint"><span className="pl-blink">PRESS ENTER</span> &middot; best with sound on</p>
          </div>
        </div>
      </div>

      {/* HUD */}
      <div className="pl-hud" aria-hidden="true">
        <div className="pl-hud-row">
          <span className="pl-status" data-stage-text>Initializing engine</span>
          <span className="pl-eq">{BARS.map((b) => <i key={b.i} style={{ "--i": b.i, "--d": `${b.d}s` }} />)}</span>
          <span className="pl-pct"><b data-pct>000</b><small>%</small></span>
        </div>
        <div className="pl-line"><span data-bar /></div>
      </div>

      <div className="pl-flash" aria-hidden="true" />
      <div className="pl-levelstart" aria-hidden="true"><span>LEVEL START</span></div>
    </div>
  );
}
