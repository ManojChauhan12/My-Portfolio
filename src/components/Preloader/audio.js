// Synthesised intro sound: a cyber-synthwave game soundtrack generated live with the Web Audio API.
// No audio files, so it costs nothing to download and has no licensing issues.
//
//   music : 108 BPM, A minor. Four layers fade in as loading progresses:
//           sub-bass + supersaw pad (filter opens with progress, sidechain "pump") -> ping-pong-delay arpeggio
//           -> kick + clap -> hi-hats, open hats and risers
//   sfx   : boot-up, data pings, glitch, finale (riser + impact + chord + sparkles), whoosh
//   fx    : generated convolution reverb + stereo delay shared by everything
//
// Browsers only allow audio after a user gesture, so createIntroAudio() must be called from a click / key
// handler (the START button does this).

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

const BPM = 108;
const BEAT = 60 / BPM;
const STEP = BEAT / 4; // 16th note
const ROOT = [45, 41, 48, 43];                       // A2, F2, C3, G2
const TRI = [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]]; // Am, F, C, G
const ARP = [0, 1, 2, 1, 0, 2, 1, 2, 0, 1, 2, 1, 0, 2, 1, 2];
const BASS_STEPS = [2, 3, 6, 10, 11, 14];            // off-beat bass: leaves room for the kick

// `ctxOverride` lets tests render the audio offline (OfflineAudioContext).
export function createIntroAudio(initialMuted = false, ctxOverride = null) {
  let ctx = ctxOverride;
  if (!ctx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try {
      ctx = new Ctx();
    } catch {
      return null;
    }
  }
  const rate = ctx.sampleRate;

  /* ───────── output chain ───────── */
  const master = ctx.createGain();
  master.gain.value = initialMuted ? 0 : 0.85;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16;
  comp.knee.value = 12;
  comp.ratio.value = 5;
  comp.attack.value = 0.004;
  comp.release.value = 0.2;
  master.connect(comp);
  comp.connect(ctx.destination);

  // reverb: generated impulse response (decaying stereo noise)
  const irLen = Math.floor(rate * 2.6);
  const ir = ctx.createBuffer(2, irLen, rate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < irLen; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / irLen, 2.6);
  }
  const conv = ctx.createConvolver();
  conv.buffer = ir;
  const revOut = ctx.createGain();
  revOut.gain.value = 0.5;
  conv.connect(revOut);
  revOut.connect(master);
  const revIn = ctx.createGain();
  revIn.connect(conv);

  // stereo feedback delay (dotted-eighth echo)
  const dlIn = ctx.createGain();
  const dL = ctx.createDelay(1), dR = ctx.createDelay(1);
  dL.delayTime.value = STEP * 3;
  dR.delayTime.value = STEP * 3;
  const dLp = ctx.createBiquadFilter();
  dLp.type = "lowpass";
  dLp.frequency.value = 2800;
  const fb = ctx.createGain();
  fb.gain.value = 0.38;
  dlIn.connect(dL);
  dL.connect(dLp);
  dLp.connect(dR);
  dR.connect(fb);
  fb.connect(dL);
  const pan = (node, v) => {
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = v;
      node.connect(p);
      p.connect(master);
    } else node.connect(master);
  };
  const dOutL = ctx.createGain(), dOutR = ctx.createGain();
  dOutL.gain.value = dOutR.gain.value = 0.7;
  dLp.connect(dOutL);
  dR.connect(dOutR);
  pan(dOutL, -0.6);
  pan(dOutR, 0.6);

  const musicBus = ctx.createGain();
  musicBus.gain.value = 0.0001;
  musicBus.connect(master);
  const padBus = ctx.createGain(); // pad ducks on every kick (sidechain feel)
  padBus.connect(musicBus);
  const sfxBus = ctx.createGain();
  sfxBus.gain.value = 0.7;
  sfxBus.connect(master);

  const noiseBuf = ctx.createBuffer(1, Math.floor(rate * 1.8), rate);
  {
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }

  /* ───────── voices ───────── */
  const sendTo = (g, target, amt) => {
    if (!amt) return;
    const s = ctx.createGain();
    s.gain.value = amt;
    g.connect(s);
    s.connect(target);
  };

  const note = ({ type = "sawtooth", f, to, t = ctx.currentTime, dur = 0.2, vol = 0.2, attack = 0.004, lp, lpTo, q = 0.8, detune = 0, dest = sfxBus, rev = 0, dly = 0 }) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(Math.max(to, 1), t + dur);
    o.detune.value = detune;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    if (lp) {
      const fl = ctx.createBiquadFilter();
      fl.type = "lowpass";
      fl.Q.value = q;
      fl.frequency.setValueAtTime(lp, t);
      if (lpTo) fl.frequency.exponentialRampToValueAtTime(Math.max(lpTo, 40), t + dur);
      o.connect(fl);
      fl.connect(g);
    } else o.connect(g);
    g.connect(dest);
    sendTo(g, revIn, rev);
    sendTo(g, dlIn, dly);
    o.start(t);
    o.stop(t + dur + 0.05);
  };

  const noise = ({ t = ctx.currentTime, dur = 0.2, vol = 0.3, type = "bandpass", f = 2000, to, q = 1, dest = sfxBus, rev = 0, rise = false }) => {
    const s = ctx.createBufferSource();
    s.buffer = noiseBuf;
    const fl = ctx.createBiquadFilter();
    fl.type = type;
    fl.Q.value = q;
    fl.frequency.setValueAtTime(f, t);
    if (to) fl.frequency.exponentialRampToValueAtTime(Math.max(to, 20), t + dur);
    const g = ctx.createGain();
    if (rise) {
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.92);
      g.gain.linearRampToValueAtTime(0.0001, t + dur);
    } else {
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    }
    s.connect(fl);
    fl.connect(g);
    g.connect(dest);
    sendTo(g, revIn, rev);
    s.start(t, Math.random() * 0.4);
    s.stop(t + dur + 0.05);
  };

  /* ───────── music ───────── */
  let timer = 0, step = 0, nextTime = 0, intensity = 0, playing = false;

  const kick = (t) => {
    note({ type: "sine", f: 165, to: 42, t, dur: 0.17, vol: 0.95, dest: musicBus });
    noise({ t, dur: 0.02, vol: 0.28, type: "highpass", f: 3000, dest: musicBus });
    padBus.gain.cancelScheduledValues(t);
    padBus.gain.setValueAtTime(0.32, t); // sidechain duck, then swell back
    padBus.gain.linearRampToValueAtTime(1, t + BEAT * 0.85);
  };
  const clap = (t) => [0, 0.012, 0.026].forEach((o) => noise({ t: t + o, dur: 0.13, vol: 0.3, f: 1700, q: 0.9, dest: musicBus, rev: 0.45 }));
  const hat = (t, open) => noise({ t, dur: open ? 0.17 : 0.035, vol: open ? 0.12 : 0.09, type: "highpass", f: 8000, dest: musicBus });

  const pad = (t, bar) => {
    const dur = STEP * 16;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(1, t + 0.55);
    g.gain.setValueAtTime(1, t + dur - 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.4);
    const fl = ctx.createBiquadFilter(); // cutoff opens as loading progresses
    fl.type = "lowpass";
    fl.Q.value = 1.1;
    fl.frequency.setValueAtTime(450 + intensity * 4200, t);
    fl.connect(g);
    g.connect(padBus);
    sendTo(g, revIn, 0.3);
    [...TRI[bar], TRI[bar][0] + 12].forEach((n) => {
      [-12, 0, 12].forEach((cents) => {
        const o = ctx.createOscillator(), og = ctx.createGain();
        o.type = "sawtooth";
        o.frequency.value = midi(n);
        o.detune.value = cents;
        og.gain.value = 0.02;
        o.connect(og);
        og.connect(fl);
        o.start(t);
        o.stop(t + dur + 0.5);
      });
    });
  };

  const riser = (t, dur) => {
    noise({ t, dur, vol: 0.24, type: "bandpass", f: 400, to: 9000, q: 1.2, dest: musicBus, rev: 0.3, rise: true });
    note({ type: "sawtooth", f: 110, to: 880, t, dur, vol: 0.05, lp: 1800, dest: musicBus, attack: dur * 0.9 });
  };

  const schedule = (t, s) => {
    const bar = Math.floor(s / 16) % 4;
    const i = s % 16;
    if (i === 0) pad(t, bar);
    if (intensity > 0.22 && i % 4 === 0) kick(t);
    if (intensity > 0.7 && i === 14) kick(t);
    if (intensity > 0.45 && (i === 4 || i === 12)) clap(t);
    if (intensity > 0.32 && i % 2 === 1) hat(t, false);
    if (intensity > 0.62 && i % 4 === 2) hat(t, true);
    if (intensity > 0.08 && BASS_STEPS.includes(i)) {
      const f = midi(ROOT[bar]);
      note({ type: "sawtooth", f, t, dur: STEP * 1.6, vol: 0.34, lp: 420, lpTo: 150, q: 2, dest: musicBus });
      note({ type: "sine", f, t, dur: STEP * 1.8, vol: 0.4, dest: musicBus });
    }
    if (intensity > 0.16) {
      const n = TRI[bar][ARP[i]] + 12 + ((i >> 2) & 1 ? 12 : 0);
      note({ type: "sawtooth", f: midi(n), t, dur: STEP * 1.5, vol: 0.055, lp: 900 + intensity * 3800, lpTo: 320, q: 3, dest: musicBus, rev: 0.12, dly: 0.5 });
    }
    if (intensity > 0.35 && bar === 3 && i === 8) riser(t, STEP * 8);
  };

  const pumpTo = (until) => {
    while (nextTime < until) {
      schedule(nextTime, step);
      nextTime += STEP;
      step += 1;
    }
  };

  const startMusic = () => {
    if (playing) return;
    playing = true;
    const now = ctx.currentTime;
    nextTime = now + 0.08;
    step = 0;
    musicBus.gain.cancelScheduledValues(now);
    musicBus.gain.setValueAtTime(0.0001, now);
    musicBus.gain.linearRampToValueAtTime(0.7, now + 1.2);
    padBus.gain.setValueAtTime(1, now);
    pumpTo(now + 0.3);
    timer = setInterval(() => pumpTo(ctx.currentTime + 0.3), 50);
  };

  const stopMusic = (fade = 1.2) => {
    if (!playing) return;
    playing = false;
    clearInterval(timer);
    const now = ctx.currentTime;
    musicBus.gain.cancelScheduledValues(now);
    musicBus.gain.setValueAtTime(Math.max(musicBus.gain.value, 0.0001), now);
    musicBus.gain.linearRampToValueAtTime(0.0001, now + fade);
  };

  /* ───────── sound effects ───────── */
  return {
    ctx,
    resume: () => (ctx.state === "suspended" && ctx.resume ? ctx.resume().catch(() => {}) : Promise.resolve()),
    setMuted: (m) => {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(m ? 0 : 0.85, ctx.currentTime + 0.08);
    },
    setIntensity: (p) => { intensity = p; },
    startMusic,
    stopMusic,
    pumpTo, // lets tests render the music offline

    // START pressed: system boot (charge-up sweep, data pings, sub impact)
    start: () => {
      const t = ctx.currentTime;
      note({ type: "sine", f: 70, to: 1200, t, dur: 0.8, vol: 0.22 });
      noise({ t, dur: 0.8, vol: 0.16, f: 200, to: 8000, q: 1.4, rev: 0.3, rise: true });
      [81, 88, 93, 100].forEach((n, i) => note({ type: "sine", f: midi(n), t: t + 0.55 + i * 0.07, dur: 0.35, vol: 0.1, rev: 0.3, dly: 0.5 }));
      note({ type: "sine", f: 90, to: 35, t: t + 0.85, dur: 0.8, vol: 0.8 });
      noise({ t: t + 0.85, dur: 0.4, vol: 0.2, type: "lowpass", f: 2400, to: 120, rev: 0.4 });
    },
    // data ping as the bar advances (pentatonic, so it always sounds musical)
    tick: (i) => note({ type: "sine", f: midi(84 + [0, 2, 4, 7, 9][i % 5]), dur: 0.12, vol: 0.15, rev: 0.18, dly: 0.4 }),
    // title glitch: digital stutter + falling buzz
    glitch: () => {
      const t = ctx.currentTime;
      for (let k = 0; k < 6; k++) {
        note({ type: "square", f: 120 + Math.random() * 1700, t: t + k * 0.045, dur: 0.04, vol: 0.11 });
        noise({ t: t + k * 0.045, dur: 0.05, vol: 0.24, type: "highpass", f: 4000 });
      }
      note({ type: "sawtooth", f: 300, to: 40, t, dur: 0.32, vol: 0.18, lp: 1500 });
    },
    // 100%: riser, then impact + power chord + sparkles
    finale: () => {
      const t = ctx.currentTime;
      noise({ t, dur: 0.75, vol: 0.3, f: 300, to: 9000, q: 1.3, rev: 0.3, rise: true });
      note({ type: "sawtooth", f: 90, to: 1400, t, dur: 0.75, vol: 0.12, lp: 3200, attack: 0.6 });
      const hit = t + 0.75;
      note({ type: "sine", f: 95, to: 30, t: hit, dur: 1.4, vol: 0.9 });
      noise({ t: hit, dur: 0.7, vol: 0.42, type: "lowpass", f: 2600, to: 100, rev: 0.5 });
      [45, 52, 57, 60, 64, 71].forEach((n) => {
        [-8, 8].forEach((d) => note({ type: "sawtooth", f: midi(n), t: hit, dur: 2.2, vol: 0.055, attack: 0.02, lp: 600, lpTo: 5200, detune: d, rev: 0.35 }));
      });
      for (let k = 0; k < 10; k++) note({ type: "sine", f: midi(93 + [0, 4, 7, 12][k % 4]), t: hit + 0.1 + k * 0.09, dur: 0.5, vol: 0.06, rev: 0.4, dly: 0.6 });
    },
    // curtains opening
    whoosh: () => {
      const t = ctx.currentTime;
      noise({ t, dur: 1.2, vol: 0.4, f: 7000, to: 200, q: 0.9, rev: 0.35 });
      note({ type: "sine", f: 120, to: 35, t, dur: 0.9, vol: 0.55 });
    },
    close: () => {
      stopMusic(0.3);
      setTimeout(() => { try { ctx.close(); } catch { /* ignore */ } }, 1800);
    },
  };
}
