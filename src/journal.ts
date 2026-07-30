import type { Draw } from "./deck";

export interface JournalEntry {
  id: string;
  ts: number;                  // epoch ms
  spread: string;              // spread name
  question: string;
  note: string;
  cards: { name: string; reversed: boolean; index: number }[];
}

const KEY = "pocket-tarot-journal";

export function loadJournal(): JournalEntry[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as JournalEntry[]) : [];
  } catch {
    return [];
  }
}

function persist(entries: JournalEntry[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(entries));
  } catch {
    // storage full or unavailable — the in-memory list still works this session
  }
}

export function saveEntry(draws: Draw[], spread: string, question: string, note: string): JournalEntry {
  const entry: JournalEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    ts: Date.now(),
    spread,
    question,
    note,
    cards: draws.map(d => ({ name: d.card.n, reversed: d.reversed, index: d.index })),
  };
  persist([entry, ...loadJournal()]);
  return entry;
}

export function deleteEntry(id: string): JournalEntry[] {
  const next = loadJournal().filter(e => e.id !== id);
  persist(next);
  return next;
}

export function clearJournal(): JournalEntry[] {
  persist([]);
  return [];
}
