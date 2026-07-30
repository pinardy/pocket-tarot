import { DECK } from "./deck";
import type { Draw } from "./deck";

/* Card of the day: deterministic for a given local date, so the card
   stays the same all day and across reloads — no network, no server. */

export function todayKey(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/* FNV-1a — tiny and stable across platforms, plenty for picking 1 of 78 */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function dailyDraw(dateKey: string): Draw {
  const h = hash(`pocket-tarot-${dateKey}`);
  const index = h % DECK.length;
  let allowReversed = true;
  try { allowReversed = localStorage.getItem("pt-reversals") !== "off"; } catch { /* default on */ }
  const reversed = allowReversed && ((h >>> 8) % 100) < 30;
  return { card: DECK[index], index, reversed };
}

interface DailyState {
  flippedDate: string;  // last date the daily card was revealed
  streak: number;       // consecutive days revealed, including flippedDate
  savedDate?: string;   // last date saved to journal, to avoid duplicates
}

const KEY = "pt-daily";

export function loadDaily(): DailyState | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as DailyState) : null;
  } catch {
    return null;
  }
}

function persist(state: DailyState) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage unavailable */ }
}

/* Called when the user reveals today's card; returns the current streak. */
export function recordFlip(dateKey: string): number {
  const prev = loadDaily();
  if (prev?.flippedDate === dateKey) return prev.streak;
  const yd = new Date();
  yd.setDate(yd.getDate() - 1);
  const streak = prev?.flippedDate === todayKey(yd) ? prev.streak + 1 : 1;
  persist({ ...prev, flippedDate: dateKey, streak });
  return streak;
}

export function markSavedToJournal(dateKey: string) {
  const prev = loadDaily();
  if (prev) persist({ ...prev, savedDate: dateKey });
}
