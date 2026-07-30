import type { Draw, Suit } from "./deck";

/* Hand-tuned Yes/No verdicts: [upright, reversed] per card.
   Minors are positional (Ace..Ten, Page, Knight, Queen, King) so a renamed
   card can't silently fall out of the table; majors are keyed by name with
   an orientation-rule fallback just in case. */
type V = "yes" | "no" | "maybe";

const MAJOR_V: Record<string, [V, V]> = {
  "The Fool": ["yes", "maybe"],
  "The Magician": ["yes", "no"],
  "The High Priestess": ["maybe", "maybe"],
  "The Empress": ["yes", "maybe"],
  "The Emperor": ["yes", "no"],
  "The Hierophant": ["yes", "no"],
  "The Lovers": ["yes", "no"],
  "The Chariot": ["yes", "no"],
  "Strength": ["yes", "maybe"],
  "The Hermit": ["maybe", "no"],
  "Wheel of Fortune": ["yes", "maybe"],
  "Justice": ["yes", "no"],
  "The Hanged Man": ["maybe", "maybe"],
  "Death": ["no", "maybe"],
  "Temperance": ["yes", "maybe"],
  "The Devil": ["no", "yes"],
  "The Tower": ["no", "maybe"],
  "The Star": ["yes", "maybe"],
  "The Moon": ["maybe", "yes"],
  "The Sun": ["yes", "yes"],
  "Judgement": ["yes", "maybe"],
  "The World": ["yes", "maybe"],
};

const MINOR_V: Record<Suit, [V, V][]> = {
  cups: [
    ["yes", "maybe"],   // Ace — new feelings flow / held back
    ["yes", "no"],      // Two — mutual bond / out of sync
    ["yes", "maybe"],   // Three — celebration / overdone
    ["maybe", "yes"],   // Four — apathy / re-engagement
    ["no", "maybe"],    // Five — loss / recovery beginning
    ["yes", "maybe"],   // Six — kindness returns / stuck in the past
    ["maybe", "yes"],   // Seven — illusions / clarity arrives
    ["no", "maybe"],    // Eight — walking away / hesitating
    ["yes", "maybe"],   // Nine — wish granted / hollow satisfaction
    ["yes", "maybe"],   // Ten — harmony / staged picture
    ["yes", "maybe"],   // Page — sweet message / unsent
    ["yes", "no"],      // Knight — heartfelt invitation / empty words
    ["yes", "maybe"],   // Queen — empathy / depleted
    ["yes", "no"],      // King — calm heart / bottled up
  ],
  wands: [
    ["yes", "no"],      // Ace — spark / damp match
    ["yes", "maybe"],   // Two — bold vision / stalling
    ["yes", "no"],      // Three — ships coming in / delays
    ["yes", "maybe"],   // Four — milestone / postponed party
    ["no", "maybe"],    // Five — friction / settling dust
    ["yes", "no"],      // Six — victory / thin applause
    ["maybe", "no"],    // Seven — holding ground / wrong hill
    ["yes", "no"],      // Eight — swift movement / stalled
    ["maybe", "no"],    // Nine — resilience / burnout
    ["no", "maybe"],    // Ten — overloaded / setting some down
    ["yes", "maybe"],   // Page — excited yes / no direction
    ["yes", "no"],      // Knight — bold adventure / reckless
    ["yes", "maybe"],   // Queen — confident warmth / dimmed
    ["yes", "no"],      // King — big vision / scorched
  ],
  swords: [
    ["yes", "no"],      // Ace — clean clarity / wrong conclusion
    ["maybe", "maybe"], // Two — stalemate either way
    ["no", "maybe"],    // Three — heartbreak / healing starts
    ["no", "maybe"],    // Four — rest, not now / gentle re-entry
    ["no", "no"],       // Five — hollow victory either way
    ["yes", "maybe"],   // Six — calmer waters / circling back
    ["no", "maybe"],    // Seven — sneaky snag / coming clean
    ["no", "yes"],      // Eight — self-tied ropes / freedom
    ["no", "maybe"],    // Nine — 3am worries / fever breaks
    ["no", "yes"],      // Ten — definite ending / dawn rising
    ["maybe", "no"],    // Page — verify first / half-facts
    ["yes", "no"],      // Knight — fast yes / aim first
    ["yes", "no"],      // Queen — clear-eyed yes / frost
    ["yes", "no"],      // King — fair ruling / stubborn logic
  ],
  pentacles: [
    ["yes", "no"],      // Ace — real opportunity / leaky pocket
    ["maybe", "no"],    // Two — juggling / mid-drop
    ["yes", "no"],      // Three — teamwork / unheard
    ["maybe", "no"],    // Four — secure but gripping / hoarding
    ["no", "maybe"],    // Five — cold spell / soup accepted
    ["yes", "no"],      // Six — fair flow / strings attached
    ["maybe", "no"],    // Seven — not ripe yet / watched pot
    ["yes", "no"],      // Eight — diligent progress / perfectionism
    ["yes", "maybe"],   // Nine — earned comfort / locked gate
    ["yes", "maybe"],   // Ten — lasting abundance / wobbly roots
    ["yes", "maybe"],   // Page — practical start / never pressed go
    ["yes", "no"],      // Knight — steady arrival / rut
    ["yes", "no"],      // Queen — grounded care / cook unfed
    ["yes", "no"],      // King — sound success / windowless vault
  ],
};

const TEXT: Record<V, string> = {
  yes: "Yes ✨",
  no: "Not right now 🌧️",
  maybe: "Maybe — sit with it 🌫️",
};

export function yesNoVerdict(d: Draw): string {
  const tuned = d.card.suit
    ? MINOR_V[d.card.suit][d.card.rank! - 1]
    : MAJOR_V[d.card.n];
  const v: V = tuned ? tuned[d.reversed ? 1 : 0] : d.reversed ? "no" : "yes";
  return TEXT[v];
}
