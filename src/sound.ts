/* Ambient sound effects, synthesized with the Web Audio API — no audio
   assets to download, works offline. Off by default; the toggle lives in
   the header and persists to localStorage. Every play function no-ops
   when sound is off or the AudioContext can't start. */

const KEY = "pt-sound";

export function soundEnabled(): boolean {
  try { return localStorage.getItem(KEY) === "on"; } catch { return false; }
}

export function setSoundEnabled(on: boolean) {
  try { localStorage.setItem(KEY, on ? "on" : "off"); } catch { /* session-only */ }
}

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

/* short band-passed noise burst — reads as paper/card friction */
function paperTick(a: AudioContext, at: number, dur: number, freq: number, peak: number) {
  const len = Math.ceil(a.sampleRate * dur);
  const buf = a.createBuffer(1, len, a.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = a.createBufferSource();
  src.buffer = buf;
  const bp = a.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = freq;
  bp.Q.value = 1.2;
  const g = a.createGain();
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(peak, at + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  src.connect(bp);
  bp.connect(g);
  g.connect(a.destination);
  src.start(at);
  src.stop(at + dur);
}

/* single soft tick when a card flips over */
export function playFlip() {
  if (!soundEnabled()) return;
  const a = audio();
  if (!a) return;
  paperTick(a, a.currentTime, 0.07, 2200, 0.12);
}

/* a quick riffle of staggered ticks while the deck is cut */
export function playShuffle() {
  if (!soundEnabled()) return;
  const a = audio();
  if (!a) return;
  const t = a.currentTime;
  for (let i = 0; i < 6; i++) {
    paperTick(a, t + i * 0.055 + Math.random() * 0.02, 0.05, 1400 + Math.random() * 1200, 0.07);
  }
}

/* gentle two-note chime for revealing the card of the day */
export function playChime() {
  if (!soundEnabled()) return;
  const a = audio();
  if (!a) return;
  const t = a.currentTime;
  [523.25, 783.99].forEach((freq, i) => {
    const o = a.createOscillator();
    o.type = "sine";
    o.frequency.value = freq;
    const g = a.createGain();
    const at = t + i * 0.09;
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(0.07, at + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, at + 1.1);
    o.connect(g);
    g.connect(a.destination);
    o.start(at);
    o.stop(at + 1.2);
  });
}
