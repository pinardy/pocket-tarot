/* ---------- types ---------- */
export type MotifKey =
  | "fool" | "magician" | "priestess" | "empress" | "emperor" | "hierophant"
  | "lovers" | "chariot" | "strength" | "hermit" | "wheel" | "justice"
  | "hanged" | "death" | "temperance" | "devil" | "tower" | "star"
  | "moon" | "sun" | "judgement" | "world";

export type Mood = "happy" | "sleepy" | "worried" | "open";

export interface TarotCard {
  n: string;        // name
  m: MotifKey;      // illustration key
  kw: string[];     // keywords
  up: string;       // upright meaning
  rv: string;       // reversed meaning
  cute: string;     // cute one-liner
}

export interface Draw {
  card: TarotCard;
  index: number;
  reversed: boolean;
}

/* ---------- deck data (Major Arcana, cute edition) ---------- */
export const DECK: TarotCard[] = [
  { n: "The Fool", m: "fool", kw: ["new beginnings", "wonder", "leap of faith"],
    up: "A fresh adventure is calling. Say yes before you feel 'ready' — the path appears as you walk it.",
    rv: "A pause before the leap. Check your little bindle: are you prepared, or just hesitating out of habit?",
    cute: "Pack snacks. Chase the horizon. ☁️" },
  { n: "The Magician", m: "magician", kw: ["willpower", "skill", "manifestation"],
    up: "You already hold every tool you need. Point your wand at one clear goal and watch things click into place.",
    rv: "Scattered sparkles. Talent is leaking into ten directions — gather it back into one.",
    cute: "Abracadabra, but make it a to-do list. ✨" },
  { n: "The High Priestess", m: "priestess", kw: ["intuition", "mystery", "inner voice"],
    up: "The answer isn't out there — it's the quiet hunch you keep ignoring. Listen inward.",
    rv: "Static on the inner radio. Too much noise; make space for silence before deciding.",
    cute: "The moon knows. So do you. 🌙" },
  { n: "The Empress", m: "empress", kw: ["nurture", "abundance", "growth"],
    up: "Something you've been tending is about to bloom. Keep watering it — and yourself.",
    rv: "The garden is thirsty because the gardener is. Care for yourself first today.",
    cute: "Growth looks slow until it doesn't. 🌸" },
  { n: "The Emperor", m: "emperor", kw: ["structure", "stability", "boundaries"],
    up: "A little structure sets you free. Build the routine, draw the boundary, wear the tiny crown.",
    rv: "Rules for the sake of rules. Loosen the grip — a mountain doesn't need to micromanage the valley.",
    cute: "Sit up straight, sovereign. 👑" },
  { n: "The Hierophant", m: "hierophant", kw: ["tradition", "learning", "guidance"],
    up: "Wisdom is available — from a mentor, a book, a well-worn path. You don't have to reinvent the key.",
    rv: "The old way isn't your way. It's okay to write your own little rulebook.",
    cute: "Some doors just need the classic key. 🗝️" },
  { n: "The Lovers", m: "lovers", kw: ["connection", "choice", "harmony"],
    up: "A meaningful connection or a heartfelt choice. Choose what makes both hearts lighter.",
    rv: "Two hearts slightly out of sync. An honest, gentle conversation re-tunes them.",
    cute: "Hearts hold hands too. 💕" },
  { n: "The Chariot", m: "chariot", kw: ["momentum", "determination", "victory"],
    up: "Full speed ahead! Grab the reins of the week — your determination is the engine.",
    rv: "Wheels spinning, going nowhere. Steer first, accelerate second.",
    cute: "Zoom, but with a seatbelt. 💨" },
  { n: "Strength", m: "strength", kw: ["courage", "gentleness", "patience"],
    up: "Real strength purrs, it doesn't roar. Meet the hard thing with soft, steady courage.",
    rv: "The inner lion is tired, not weak. Rest is part of bravery.",
    cute: "Brave and fluffy are not opposites. 🦁" },
  { n: "The Hermit", m: "hermit", kw: ["reflection", "solitude", "insight"],
    up: "Step back with your little lantern. A quiet evening alone will show you the next step.",
    rv: "Hiding, not reflecting. The lantern is for finding your way back, too.",
    cute: "Introvert magic hours: activated. 🏮" },
  { n: "Wheel of Fortune", m: "wheel", kw: ["change", "cycles", "luck"],
    up: "The wheel is turning in your favor. Ride the good spin — and stay humble, it keeps turning.",
    rv: "A wobbly spin. What you can't control, release; what you can, hold gently.",
    cute: "Round and round — wheee! 🎡" },
  { n: "Justice", m: "justice", kw: ["fairness", "truth", "balance"],
    up: "Truth tips the scales. Be honest, be fair, and the outcome balances itself.",
    rv: "The scales feel unfair — check whether one side is holding a grudge instead of a fact.",
    cute: "Weigh it out, sweetly but squarely. ⚖️" },
  { n: "The Hanged Man", m: "hanged", kw: ["new perspective", "pause", "surrender"],
    up: "Hang upside down for a moment (like a cozy little bat). The problem looks different from here.",
    rv: "Stuck in the pause. You've seen the new angle — now flip right-side up and act.",
    cute: "Upside down is a valid viewpoint. 🦇" },
  { n: "Death", m: "death", kw: ["transformation", "endings", "renewal"],
    up: "Not spooky — just a chapter ending so a better one can start. Let the old skin go.",
    rv: "Clinging to a cocoon you've outgrown. The wings are ready even if you're nervous.",
    cute: "Every ghost was once a caterpillar. Sort of. 👻" },
  { n: "Temperance", m: "temperance", kw: ["balance", "moderation", "blending"],
    up: "The perfect blend: a little work, a little rest, a little tea. Mix patiently.",
    rv: "Overpouring on one side. Steady the hand; small sips, not floods.",
    cute: "Brewed slowly, sipped happily. 🍵" },
  { n: "The Devil", m: "devil", kw: ["temptation", "attachment", "shadow"],
    up: "A cute little gremlin of a habit has you on a string — notice the string. It's looser than it looks.",
    rv: "The chains are slipping off. Freedom from that sticky habit is close; keep going.",
    cute: "The gremlin is smol. You are big. 😈" },
  { n: "The Tower", m: "tower", kw: ["upheaval", "revelation", "rebuild"],
    up: "A sudden shake-up clears wobbly foundations. It's startling — and secretly a favor.",
    rv: "The wobble was felt but the fall avoided. Reinforce quietly before the next storm.",
    cute: "Sometimes the blocks fall so the castle improves. ⚡" },
  { n: "The Star", m: "star", kw: ["hope", "healing", "inspiration"],
    up: "After the storm, a soft glowing hope. Make the wish — the sky is listening.",
    rv: "The star is behind a cloud, not gone. Rest tonight; hope is recharging.",
    cute: "Twinkle status: fully operational. ⭐" },
  { n: "The Moon", m: "moon", kw: ["dreams", "uncertainty", "subconscious"],
    up: "Things look fuzzy in moonlight. Don't decide at midnight — feelings are loud, facts are asleep.",
    rv: "The fog is lifting. What confused you last week makes sense by morning.",
    cute: "Sleepy moon says: nap on it. 🌛" },
  { n: "The Sun", m: "sun", kw: ["joy", "success", "vitality"],
    up: "Pure warm yes-energy. Success, play, and a genuinely good day are shining on you.",
    rv: "The sun is out; the curtains are closed. Open them — joy needs an invitation sometimes.",
    cute: "Certified good-day forecast. ☀️" },
  { n: "Judgement", m: "judgement", kw: ["awakening", "calling", "renewal"],
    up: "A wake-up bell rings! An old chapter asks to be reviewed, forgiven, and graduated from.",
    rv: "Snoozing the calling. The bell will keep ringing, gently, until you answer.",
    cute: "Ding ding — destiny on line one. 🔔" },
  { n: "The World", m: "world", kw: ["completion", "wholeness", "celebration"],
    up: "A cycle completes beautifully. Take the victory lap — you've earned the confetti.",
    rv: "So close to done. One small loose end wants tying before the celebration.",
    cute: "Whole wide world, whole happy you. 🌍" },
];
