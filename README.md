# Portfolio: S. Manoj Chauhan (Full Stack & AI/ML)

React 18 + Vite. Responsive, accessible, dark/light themes.

## Run
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

## Where to edit things
| What | File |
| --- | --- |
| Name, contact info, typed roles, status pill, GitHub/LinkedIn, nav | `src/data/site.js` |
| Projects (add as many as you like: the section stays compact, with search, filters, "Show more" and a details pop-up) | `src/data/projects.js` |
| "My Work" page: highlights, education, certifications, coursework | `src/data/education.js` |
| Services cards | `src/data/services.js` |
| Skill icons and skill groups | `src/data/skills.js` |
| Profile photo (transparent cut-out, used in Hero + About) | replace `src/assets/profile.webp` |
| Resume PDF | replace `src/assets/resume.pdf` |
| Colours / theme tokens | top of `src/index.css` |

## Pages
Three pages, using a tiny built-in hash router (no extra dependency, works on any static host):
- `#/` (home): Hero, About, Services, Skills, Projects, Resume, Contact
- `#/work` (**My Work**, opened by the "View my work" button): highlights, education timeline, certifications, coursework
- `#/resume` (**Resume**, opened by "View resume" and the nav link): animated designed view + PDF preview, with Download / Print
Source: `src/components/WorkPage/`, `src/components/ResumePage/` (content in `src/data/resume.js`), router in `src/hooks/useRoute.js`.

## Loading intro (game-style, full screen)
Plays once per browser session. It opens on a **title screen with a START button** (browsers only allow sound after a click),
then runs a ~7 s game-style loader that uses the whole screen edge to edge: a 3D tunnel of neon frames rushing toward you,
a warp-speed starfield, rotating 3D holo-cubes and a radar around a large logo, a glitching title, a live equaliser,
scrolling data streams and a segmented loading bar that runs along the very bottom of the screen with realistic hitches.
The status line cycles through "Initializing engine / Loading assets / Compiling shaders / Training neural nets /
Spawning world / Loading...", and a "LEVEL START" finale plays before the curtains open (about 10-11 s from START).
A **Full screen** button (or the F key) puts the intro in real browser fullscreen; it exits automatically when the intro ends.
It also waits for the real page (fonts, portrait image) to be ready, and is skipped for deep links like `/#projects`
and for visitors who prefer reduced motion. "Skip intro" and Esc always work; Sound can be muted from the top bar.
Sound is a cyber-synthwave game soundtrack synthesised live in the browser (108 BPM, A minor): sub-bass and a supersaw pad
that opens up with progress, then arpeggio, kick/clap, hats and risers fade in, with reverb and a stereo delay, plus boot,
ping, glitch, finale-impact and whoosh effects. No audio files are used.
Code: `src/components/Preloader/` (`Preloader.jsx`, `Preloader.css`, `audio.js`).
Tune it at the top of `Preloader.jsx`: `DURATION_MS` (loading length), `FINALE_MS`, `STAGES` (the status text); the tempo and
chords are at the top of `audio.js`. To see it again, open the site in a new tab/session.

## 3D (light and dark mode)
Real CSS 3D (no WebGL, no extra library) in both themes: a backdrop of cubes, gyroscopes, spheres and rings at different
depths that tilts with the mouse and drifts on scroll (`src/components/ui/Scene3D.jsx`: pastel glass in light mode, neon
wireframe in dark mode); a 3D orbit of tech icons around the hero portrait; a rotating 3D object in every section that turns
as you scroll past it (`Deco3D.jsx`); 3D flip-in reveals; extruded 3D section titles; coin-flip skill icons; and, in dark
mode, card icons and headings that float in front of the card as it tilts (`bottom of src/index.css`).
All of it respects "reduced motion". Tip: never put a big `box-shadow` on something inside a 3D scene (it gets clipped to a
rectangle); use a gradient or `filter: drop-shadow` on a leaf element instead.

## Animations
Hero: neural-network canvas that reaches toward the cursor, staggered entrance, shimmering name, 3D-tilting photo with orbit ring.
Site-wide: cursor glow, 3D tilt cards with glare, magnetic buttons, button shine, word-by-word section titles, directional
scroll reveals, scroll-driven parallax, smart header (hides on scroll down). All of it is switched off for visitors who prefer
reduced motion, and the mouse effects only run on devices with a mouse. Code: `src/components/ui/` and `src/hooks/useInteractions.js`.

## Light mode
Animated pastel aurora background, floating shapes and frosted-glass cards. Switching themes ripples out from the toggle button
(View Transitions API, instant fallback). Code: `src/components/ui/Ambient.jsx`, `src/hooks/useTheme.js`, bottom of `src/index.css`.

## Contact form
Uses [Web3Forms](https://web3forms.com). To use your own key, copy `.env.example` to `.env`
and set `VITE_WEB3FORMS_KEY`. Without it the key that was already in the code is used.

## Deploy
`base` is `./`, so the contents of `dist/` work on Netlify, Vercel, GitHub Pages, S3, etc.
