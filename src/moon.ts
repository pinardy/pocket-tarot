/* Lunar phase, computed locally — no API, works offline. Good to within a
   few hours, which is plenty for ambience. Anchored to the new moon of
   2000-01-06 18:14 UTC and the mean synodic month. */

const SYNODIC = 29.530588853; // days, mean new-moon-to-new-moon
const EPOCH = Date.UTC(2000, 0, 6, 18, 14) / 86400000;

export interface MoonPhase {
  name: string;
  emoji: string;
  age: number;     // days since new moon
  isFull: boolean; // within ~1.5 days of exact full — the full-moon-spread window
}

const PHASES: [string, string][] = [
  ["New Moon", "🌑"],
  ["Waxing Crescent", "🌒"],
  ["First Quarter", "🌓"],
  ["Waxing Gibbous", "🌔"],
  ["Full Moon", "🌕"],
  ["Waning Gibbous", "🌖"],
  ["Last Quarter", "🌗"],
  ["Waning Crescent", "🌘"],
];

export function moonPhase(d = new Date()): MoonPhase {
  const days = d.getTime() / 86400000;
  const age = (((days - EPOCH) % SYNODIC) + SYNODIC) % SYNODIC;
  const [name, emoji] = PHASES[Math.round((age / SYNODIC) * 8) % 8];
  return { name, emoji, age, isFull: Math.abs(age - SYNODIC / 2) < 1.5 };
}
