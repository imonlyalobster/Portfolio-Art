/**
 * Sottofondo ambient generativo (Web Audio, nessun file audio).
 * Ispirato al metodo dei loop di lunghezze diverse: ogni voce ripete una nota con un periodo
 * proprio (17–41 s), così le combinazioni non si ripetono quasi mai. Sopra, un bordone lento.
 * Si accende solo dopo un gesto dell'utente (regola dei browser) e ricorda la scelta.
 */
const KEY = 'mp-ambient';
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let timers: number[] = [];
let on = false;

function impulse(c: AudioContext, seconds = 7, decay = 2.6) {
  const len = c.sampleRate * seconds;
  const buf = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

function build() {
  ctx = new AudioContext();
  master = ctx.createGain();
  master.gain.value = 0;
  const comp = ctx.createDynamicsCompressor();
  const verb = ctx.createConvolver();
  verb.buffer = impulse(ctx);
  const wet = ctx.createGain(); wet.gain.value = 0.75;
  const dry = ctx.createGain(); dry.gain.value = 0.35;
  const tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 1800;
  tone.connect(dry).connect(comp);
  tone.connect(verb).connect(wet).connect(comp);
  comp.connect(master).connect(ctx.destination);

  // bordone: due sinusoidi leggermente scordate, respiro lento
  [37, 44].forEach((m, i) => {
    const o = ctx!.createOscillator(); o.type = 'sine'; o.frequency.value = hz(m); o.detune.value = i ? 4 : -4;
    const g = ctx!.createGain(); g.gain.value = 0.05;
    const lfo = ctx!.createOscillator(); lfo.frequency.value = 0.03 + i * 0.017;
    const lg = ctx!.createGain(); lg.gain.value = 0.03;
    lfo.connect(lg).connect(g.gain);
    o.connect(g).connect(tone); o.start(); lfo.start();
  });

  // voci: nota, periodo (s), ritardo iniziale (s)
  const voices: [number, number, number][] = [
    [53, 17.8, 2], [56, 20.1, 7], [60, 23.3, 4], [61, 29.4, 13], [63, 31.7, 9], [65, 37.9, 18], [68, 41.3, 24],
  ];
  voices.forEach(([m, period, delay]) => {
    const play = () => {
      if (!ctx || !on) return;
      const t = ctx.currentTime + 0.05;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.09, t + 2.4);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 11);
      [0, 7].forEach((det, k) => {
        const o = ctx!.createOscillator();
        o.type = k ? 'triangle' : 'sine';
        o.frequency.value = hz(m); o.detune.value = det;
        const og = ctx!.createGain(); og.gain.value = k ? 0.25 : 1;
        o.connect(og).connect(g); o.start(t); o.stop(t + 11.5);
      });
      g.connect(tone);
    };
    timers.push(window.setTimeout(() => { play(); timers.push(window.setInterval(play, period * 1000)); }, delay * 1000));
  });
}

export function setAmbient(next: boolean) {
  on = next;
  try { localStorage.setItem(KEY, next ? 'on' : 'off'); } catch {}
  document.querySelectorAll('[data-ambient-toggle]').forEach((b) => b.setAttribute('aria-pressed', String(next)));
  if (next) {
    if (!ctx) build();
    ctx!.resume();
    master!.gain.cancelScheduledValues(ctx!.currentTime);
    master!.gain.setTargetAtTime(0.5, ctx!.currentTime, 2.5);
  } else if (ctx && master) {
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.6);
    const c = ctx;
    window.setTimeout(() => { if (!on) { timers.forEach(clearTimeout); timers.forEach(clearInterval); timers = []; c.close(); ctx = null; master = null; } }, 2500);
  }
}

export function initAmbient() {
  const btn = document.querySelectorAll<HTMLButtonElement>('[data-ambient-toggle]');
  btn.forEach((b) => b.addEventListener('click', () => setAmbient(!on)));
  let saved = 'off';
  try { saved = localStorage.getItem(KEY) || 'off'; } catch {}
  btn.forEach((b) => b.setAttribute('aria-pressed', 'false'));
  if (saved === 'on') {
    // i browser vietano l'avvio automatico: riparte al primo gesto sulla pagina
    btn.forEach((b) => b.classList.add('pending'));
    const start = (e: Event) => {
      if ((e.target as Element | null)?.closest?.('[data-ambient-toggle]')) { off(); return; }
      off(); if (!on) setAmbient(true);
    };
    const off = () => { btn.forEach((b) => b.classList.remove('pending')); window.removeEventListener('pointerdown', start); window.removeEventListener('keydown', start); };
    window.addEventListener('pointerdown', start);
    window.addEventListener('keydown', start);
  }
}
