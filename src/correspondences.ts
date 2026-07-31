import { DECK } from "./deck";
import type { Suit, TarotCard } from "./deck";

/* Study-depth correspondences (Golden Dawn attributions for the majors,
   suit elements + rank numerology for the minors). Returned as display-ready
   chip strings; Lenormand cards have none. */

const MAJOR_ASTRO: Record<string, [element: string, astro: string]> = {
  "The Fool": ["💨 Air", "♅ Uranus"],
  "The Magician": ["💨 Air", "☿ Mercury"],
  "The High Priestess": ["💧 Water", "☽ Moon"],
  "The Empress": ["🌿 Earth", "♀ Venus"],
  "The Emperor": ["🔥 Fire", "♈ Aries"],
  "The Hierophant": ["🌿 Earth", "♉ Taurus"],
  "The Lovers": ["💨 Air", "♊ Gemini"],
  "The Chariot": ["💧 Water", "♋ Cancer"],
  "Strength": ["🔥 Fire", "♌ Leo"],
  "The Hermit": ["🌿 Earth", "♍ Virgo"],
  "Wheel of Fortune": ["🔥 Fire", "♃ Jupiter"],
  "Justice": ["💨 Air", "♎ Libra"],
  "The Hanged Man": ["💧 Water", "♆ Neptune"],
  "Death": ["💧 Water", "♏ Scorpio"],
  "Temperance": ["🔥 Fire", "♐ Sagittarius"],
  "The Devil": ["🌿 Earth", "♑ Capricorn"],
  "The Tower": ["🔥 Fire", "♂ Mars"],
  "The Star": ["💨 Air", "♒ Aquarius"],
  "The Moon": ["💧 Water", "♓ Pisces"],
  "The Sun": ["🔥 Fire", "☉ Sun"],
  "Judgement": ["🔥 Fire", "♇ Pluto"],
  "The World": ["🌿 Earth", "♄ Saturn"],
};

const SUIT_ELEMENT: Record<Suit, string> = {
  cups: "💧 Water",
  wands: "🔥 Fire",
  swords: "💨 Air",
  pentacles: "🌿 Earth",
};

const RANK_NUMEROLOGY: Record<number, string> = {
  1: "One — new beginnings",
  2: "Two — duality & choice",
  3: "Three — growth",
  4: "Four — stability",
  5: "Five — change & friction",
  6: "Six — harmony",
  7: "Seven — reflection",
  8: "Eight — momentum",
  9: "Nine — fruition",
  10: "Ten — completion",
  11: "Page — curiosity",
  12: "Knight — action",
  13: "Queen — nurture",
  14: "King — mastery",
};

export function correspondencesFor(card: TarotCard): string[] | null {
  if (card.num != null) return null; // lenormand
  if (card.suit && card.rank) return [SUIT_ELEMENT[card.suit], RANK_NUMEROLOGY[card.rank]];
  const astro = MAJOR_ASTRO[card.n];
  if (!astro) return null;
  const key = DECK.indexOf(card);
  return [`Key ${key === 0 ? "0" : key}`, ...astro];
}
