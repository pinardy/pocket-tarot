import { useState, useMemo, useCallback } from "react";
import type { JSX } from "react";

/* ---------- types ---------- */
type MotifKey =
  | "fool" | "magician" | "priestess" | "empress" | "emperor" | "hierophant"
  | "lovers" | "chariot" | "strength" | "hermit" | "wheel" | "justice"
  | "hanged" | "death" | "temperance" | "devil" | "tower" | "star"
  | "moon" | "sun" | "judgement" | "world";

type Mood = "happy" | "sleepy" | "worried" | "open";

interface TarotCard {
  n: string;        // name
  m: MotifKey;      // illustration key
  kw: string[];     // keywords
  up: string;       // upright meaning
  rv: string;       // reversed meaning
  cute: string;     // cute one-liner
}

interface Draw {
  card: TarotCard;
  index: number;
  reversed: boolean;
}

/* ---------- palette ---------- */
const C = {
  night: "#241A38",      // deep plum night sky
  nightSoft: "#332552",
  lavender: "#B9A7E0",
  cream: "#FFF6E8",
  blush: "#F6A8BC",
  gold: "#F2C879",
  ink: "#3D2E55",
};
const CARD_BGS = ["#C9B8E8", "#F2B9C9", "#B7DCC4", "#F2D9A0", "#B9D4EE"];

/* ---------- deck data (Major Arcana, cute edition) ---------- */
const DECK: TarotCard[] = [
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

/* ---------- kawaii face ---------- */
function Face({ x = 0, y = 0, s = 1, mood = "happy" }: { x?: number; y?: number; s?: number; mood?: Mood }) {
  const mouth =
    mood === "sleepy" ? <path d={`M${x - 6} ${y + 8} q6 3 12 0`} fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" /> :
    mood === "worried" ? <path d={`M${x - 5} ${y + 10} q5 -4 10 0`} fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" /> :
    mood === "open" ? <ellipse cx={x} cy={y + 9} rx={4.5 * s} ry={5.5 * s} fill={C.ink} /> :
    <path d={`M${x - 6} ${y + 7} q6 6 12 0`} fill="none" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" />;
  const eyes = mood === "sleepy"
    ? <>
        <path d={`M${x - 16} ${y} q4 4 8 0`} fill="none" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" />
        <path d={`M${x + 8} ${y} q4 4 8 0`} fill="none" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" />
      </>
    : <>
        <circle cx={x - 12 * s} cy={y} r={3.4 * s} fill={C.ink} />
        <circle cx={x + 12 * s} cy={y} r={3.4 * s} fill={C.ink} />
        <circle cx={x - 11 * s} cy={y - 1.2} r={1.1} fill="#fff" />
        <circle cx={x + 13 * s} cy={y - 1.2} r={1.1} fill="#fff" />
      </>;
  return (
    <g>
      {eyes}
      <ellipse cx={x - 18 * s} cy={y + 6} rx={4.5} ry={2.8} fill={C.blush} opacity="0.7" />
      <ellipse cx={x + 18 * s} cy={y + 6} rx={4.5} ry={2.8} fill={C.blush} opacity="0.7" />
      {mouth}
    </g>
  );
}

function Sparkles({ seed = 1 }: { seed?: number }) {
  const pts = useMemo(() => {
    const a = [];
    let r = seed * 9301 + 49297;
    for (let i = 0; i < 7; i++) {
      r = (r * 233280 + 9301) % 2147483647;
      const x = 15 + (r % 170);
      r = (r * 16807) % 2147483647;
      const y = 15 + (r % 250);
      a.push({ x, y, s: 1.5 + (i % 3) });
    }
    return a;
  }, [seed]);
  return (
    <g opacity="0.85">
      {pts.map((p, i) => (
        <path key={i} d={`M${p.x} ${p.y - p.s * 2} L${p.x + p.s} ${p.y} L${p.x} ${p.y + p.s * 2} L${p.x - p.s} ${p.y} Z`} fill={i % 2 ? C.gold : "#fff"} />
      ))}
    </g>
  );
}

/* ---------- card illustrations ---------- */
function Motif({ m }: { m: MotifKey }): JSX.Element | null {
  switch (m) {
    case "fool": return (
      <g>
        <ellipse cx="100" cy="150" rx="52" ry="36" fill="#fff" />
        <ellipse cx="65" cy="140" rx="26" ry="22" fill="#fff" />
        <ellipse cx="135" cy="138" rx="28" ry="24" fill="#fff" />
        <Face x={100} y={148} />
        <line x1="148" y1="118" x2="168" y2="96" stroke="#C9A26B" strokeWidth="4" strokeLinecap="round" />
        <circle cx="172" cy="92" r="9" fill={C.blush} />
      </g>);
    case "magician": return (
      <g>
        <rect x="60" y="185" width="80" height="10" rx="5" fill={C.ink} />
        <line x1="100" y1="185" x2="100" y2="120" stroke="#C9A26B" strokeWidth="6" strokeLinecap="round" />
        <path d="M100 96 L107 112 L124 112 L110 122 L115 138 L100 128 L85 138 L90 122 L76 112 L93 112 Z" fill={C.gold} />
        <Face x={100} y={165} s={0.8} mood="open" />
      </g>);
    case "priestess": return (
      <g>
        <path d="M130 80 A62 62 0 1 0 130 220 A48 48 0 1 1 130 80 Z" fill={C.gold} />
        <Face x={92} y={148} mood="happy" />
      </g>);
    case "empress": return (
      <g>
        {[0, 60, 120, 180, 240, 300].map(a => (
          <ellipse key={a} cx={100 + 34 * Math.cos((a * Math.PI) / 180)} cy={140 + 34 * Math.sin((a * Math.PI) / 180)} rx="20" ry="16" fill={C.blush} transform={`rotate(${a} ${100 + 34 * Math.cos((a * Math.PI) / 180)} ${140 + 34 * Math.sin((a * Math.PI) / 180)})`} />
        ))}
        <circle cx="100" cy="140" r="28" fill={C.gold} />
        <Face x={100} y={138} s={0.7} />
        <line x1="100" y1="168" x2="100" y2="215" stroke="#7FB77E" strokeWidth="5" strokeLinecap="round" />
      </g>);
    case "emperor": return (
      <g>
        <path d="M40 210 L100 105 L160 210 Z" fill="#B9A7E0" />
        <path d="M100 105 L120 140 L80 140 Z" fill="#fff" />
        <path d="M84 92 L92 104 L100 90 L108 104 L116 92 L116 106 L84 106 Z" fill={C.gold} />
        <Face x={100} y={168} s={0.8} />
      </g>);
    case "hierophant": return (
      <g>
        <circle cx="100" cy="125" r="26" fill="none" stroke={C.gold} strokeWidth="9" />
        <rect x="95" y="148" width="10" height="60" rx="5" fill={C.gold} />
        <rect x="105" y="182" width="18" height="8" rx="4" fill={C.gold} />
        <rect x="105" y="196" width="14" height="8" rx="4" fill={C.gold} />
        <Face x={100} y={124} s={0.6} />
      </g>);
    case "lovers": return (
      <g>
        <path d="M78 122 C58 100 28 118 40 146 C48 165 78 182 78 182 C78 182 104 163 112 146 C122 118 96 100 78 122Z" fill={C.blush} />
        <path d="M128 138 C112 120 88 134 98 156 C104 170 128 184 128 184 C128 184 148 170 154 156 C162 134 142 120 128 138Z" fill="#FF8FAF" />
        <Face x={76} y={140} s={0.62} />
        <Face x={127} y={152} s={0.55} mood="open" />
      </g>);
    case "chariot": return (
      <g>
        <path d="M100 92 L112 118 L140 122 L120 141 L125 169 L100 155 L75 169 L80 141 L60 122 L88 118 Z" fill={C.gold} />
        <Face x={100} y={130} s={0.65} mood="open" />
        <path d="M52 190 q16 -8 32 0 q16 8 32 0 q16 -8 32 0" fill="none" stroke={C.lavender} strokeWidth="5" strokeLinecap="round" />
        <line x1="38" y1="150" x2="58" y2="150" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <line x1="30" y1="164" x2="54" y2="164" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </g>);
    case "strength": return (
      <g>
        {[0, 45, 90, 135, 180, 225, 270, 315].map(a => (
          <circle key={a} cx={100 + 40 * Math.cos((a * Math.PI) / 180)} cy={145 + 40 * Math.sin((a * Math.PI) / 180)} r="14" fill={C.gold} />
        ))}
        <circle cx="100" cy="145" r="36" fill="#FFDFA8" />
        <Face x={100} y={142} s={0.85} />
        <ellipse cx="100" cy="156" rx="7" ry="5" fill="#C9A26B" />
      </g>);
    case "hermit": return (
      <g>
        <path d="M78 118 h44 l8 16 h-60 Z" fill={C.ink} />
        <rect x="74" y="134" width="52" height="62" rx="10" fill="#FFE9B8" stroke={C.ink} strokeWidth="4" />
        <rect x="94" y="102" width="12" height="16" rx="5" fill={C.ink} />
        <path d="M78 196 h44 l6 12 h-56 Z" fill={C.ink} />
        <Face x={100} y={162} s={0.62} mood="sleepy" />
        <circle cx="100" cy="150" r="44" fill={C.gold} opacity="0.18" />
      </g>);
    case "wheel": return (
      <g>
        <circle cx="100" cy="148" r="52" fill="#fff" />
        {[0, 60, 120, 180, 240, 300].map(a => (
          <path key={a} d={`M100 148 L${100 + 52 * Math.cos((a * Math.PI) / 180)} ${148 + 52 * Math.sin((a * Math.PI) / 180)} A52 52 0 0 1 ${100 + 52 * Math.cos(((a + 60) * Math.PI) / 180)} ${148 + 52 * Math.sin(((a + 60) * Math.PI) / 180)} Z`} fill={a % 120 ? C.lavender : C.blush} opacity={a % 120 ? 0.9 : 0.8} />
        ))}
        <circle cx="100" cy="148" r="22" fill={C.gold} />
        <Face x={100} y={146} s={0.5} mood="open" />
      </g>);
    case "justice": return (
      <g>
        <line x1="100" y1="100" x2="100" y2="196" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
        <line x1="56" y1="120" x2="144" y2="120" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
        <path d="M40 150 a17 17 0 0 0 34 0 Z" fill={C.gold} />
        <line x1="56" y1="120" x2="56" y2="148" stroke={C.ink} strokeWidth="3" />
        <path d="M126 158 a17 17 0 0 0 34 0 Z" fill={C.gold} />
        <line x1="144" y1="120" x2="144" y2="156" stroke={C.ink} strokeWidth="3" />
        <circle cx="100" cy="100" r="8" fill={C.blush} />
      </g>);
    case "hanged": return (
      <g>
        <line x1="50" y1="96" x2="150" y2="96" stroke="#C9A26B" strokeWidth="6" strokeLinecap="round" />
        <path d="M100 100 C86 100 78 116 84 130 L74 152 L90 142 C94 150 106 150 110 142 L126 152 L116 130 C122 116 114 100 100 100Z" fill={C.nightSoft} transform="rotate(180 100 128)" />
        <Face x={100} y={132} s={0.6} />
        <path d="M88 96 l-8 14 M112 96 l8 14" stroke={C.nightSoft} strokeWidth="5" strokeLinecap="round" />
      </g>);
    case "death": return (
      <g>
        <path d="M64 200 L64 140 A36 36 0 0 1 136 140 L136 200 L122 188 L108 200 L94 188 L80 200 Z" fill="#fff" />
        <Face x={100} y={144} s={0.75} mood="open" />
        <path d="M142 120 q10 -14 2 -26" fill="none" stroke={C.lavender} strokeWidth="4" strokeLinecap="round" />
      </g>);
    case "temperance": return (
      <g>
        <path d="M62 140 h76 v14 a38 32 0 0 1 -76 0 Z" fill="#fff" />
        <path d="M138 148 q22 4 8 24 q-6 8 -12 4" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="100" cy="140" rx="38" ry="8" fill={C.gold} />
        <Face x={100} y={168} s={0.62} mood="sleepy" />
        <path d="M88 118 q4 -10 -2 -18 M108 118 q4 -10 -2 -18" fill="none" stroke={C.lavender} strokeWidth="4" strokeLinecap="round" opacity="0.9" />
      </g>);
    case "devil": return (
      <g>
        <circle cx="100" cy="150" r="42" fill="#C9B6F0" />
        <path d="M70 122 L60 96 L84 110 Z" fill="#C9B6F0" />
        <path d="M130 122 L140 96 L116 110 Z" fill="#C9B6F0" />
        <Face x={100} y={146} s={0.8} mood="open" />
        <path d="M138 176 q22 10 14 30" fill="none" stroke="#C9B6F0" strokeWidth="6" strokeLinecap="round" />
        <path d="M150 204 l8 8 l-12 2 Z" fill="#C9B6F0" />
      </g>);
    case "tower": return (
      <g>
        <rect x="76" y="118" width="48" height="92" rx="8" fill="#fff" />
        <path d="M70 118 h60 l-8 -16 h-44 Z" fill={C.lavender} />
        <path d="M118 84 L102 108 L114 108 L98 134" fill="none" stroke={C.gold} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <Face x={100} y={162} s={0.62} mood="worried" />
      </g>);
    case "star": return (
      <g>
        <path d="M100 84 L114 126 L158 128 L122 152 L134 196 L100 168 L66 196 L78 152 L42 128 L86 126 Z" fill={C.gold} />
        <Face x={100} y={140} s={0.7} />
      </g>);
    case "moon": return (
      <g>
        <circle cx="100" cy="148" r="50" fill="#FFE9B8" />
        <circle cx="82" cy="130" r="7" fill="#F4D28C" opacity="0.8" />
        <circle cx="120" cy="164" r="9" fill="#F4D28C" opacity="0.8" />
        <Face x={100} y={146} s={0.85} mood="sleepy" />
      </g>);
    case "sun": return (
      <g>
        {[...Array(12)].map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return <line key={i} x1={100 + 56 * Math.cos(a)} y1={148 + 56 * Math.sin(a)} x2={100 + 72 * Math.cos(a)} y2={148 + 72 * Math.sin(a)} stroke={C.gold} strokeWidth="6" strokeLinecap="round" />;
        })}
        <circle cx="100" cy="148" r="46" fill={C.gold} />
        <Face x={100} y={146} s={0.85} />
      </g>);
    case "judgement": return (
      <g>
        <path d="M100 100 C74 100 68 150 58 168 h84 C132 150 126 100 100 100Z" fill={C.gold} />
        <circle cx="100" cy="180" r="9" fill={C.ink} />
        <rect x="94" y="88" width="12" height="10" rx="5" fill={C.ink} />
        <Face x={100} y={138} s={0.62} mood="open" />
        <path d="M52 150 q-8 8 -4 18 M148 150 q8 8 4 18" fill="none" stroke={C.lavender} strokeWidth="4" strokeLinecap="round" />
      </g>);
    case "world": return (
      <g>
        <circle cx="100" cy="148" r="46" fill="#9FD8F5" />
        <path d="M66 132 q18 -12 32 2 q10 10 -6 16 q-20 6 -26 -18Z" fill="#8FCB8A" />
        <path d="M112 160 q18 -4 20 12 q2 14 -14 10 q-14 -4 -6 -22Z" fill="#8FCB8A" />
        <Face x={100} y={144} s={0.8} />
        <path d="M42 148 a58 58 0 0 0 116 0" fill="none" stroke={C.gold} strokeWidth="5" strokeLinecap="round" strokeDasharray="2 10" />
      </g>);
    default: return null;
  }
}

/* ---------- watercolour machinery ----------
   wc-*    : the "painted" layer — fractal-noise displacement gives every shape
             a ragged, hand-brushed edge; slight blur + desaturation mutes
             flat digital colour into pigment.
   bleed-* : a heavily displaced + blurred copy rendered UNDERNEATH the motif,
             like wet paint spreading past the stroke.
   grain-* : paper tooth, generated noise composited at low alpha.            */
function WCDefs({ id, seed = 0 }: { id: string; seed?: number }) {
  return (
    <defs>
      <clipPath id={`clip-${id}`}><rect width="200" height="300" rx="16" /></clipPath>
      <filter id={`wc-${id}`} x="-15%" y="-15%" width="130%" height="130%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed={seed * 7 + 5} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="7" />
        <feGaussianBlur stdDeviation="0.45" />
        <feColorMatrix type="saturate" values="0.8" />
      </filter>
      <filter id={`bleed-${id}`} x="-30%" y="-30%" width="160%" height="160%">
        <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed={seed * 3 + 2} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="18" />
        <feGaussianBlur stdDeviation="3" />
      </filter>
      <filter id={`grain-${id}`} x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed + 1} />
        <feColorMatrix type="matrix" values="0 0 0 0 0.48  0 0 0 0 0.42  0 0 0 0 0.34  0.14 0.14 0.14 0 0" />
      </filter>
    </defs>
  );
}

function CardFront({ card, index }: { card: TarotCard; index: number }) {
  const tint = CARD_BGS[index % CARD_BGS.length];
  const id = `f${index}`;
  return (
    <svg viewBox="0 0 200 300" className="w-full h-full block">
      <WCDefs id={id} seed={index} />
      <rect width="200" height="300" rx="16" fill="#FBF6EC" />
      <g clipPath={`url(#clip-${id})`}>
        {/* soft tinted washes pooling in the corners */}
        <g filter={`url(#bleed-${id})`} opacity="0.55">
          <ellipse cx="26" cy="24" rx="78" ry="60" fill={tint} />
          <ellipse cx="178" cy="256" rx="88" ry="70" fill={tint} />
          <ellipse cx="176" cy="40" rx="46" ry="40" fill={tint} opacity="0.6" />
          <ellipse cx="20" cy="270" rx="42" ry="36" fill={tint} opacity="0.6" />
        </g>
        {/* pigment bleeding out from under the motif */}
        <g filter={`url(#bleed-${id})`} opacity="0.4"><Motif m={card.m} /></g>
        {/* the painted layer */}
        <g filter={`url(#wc-${id})`}>
          <Sparkles seed={index + 3} />
          <Motif m={card.m} />
        </g>
        {/* paper tooth */}
        <rect width="200" height="300" filter={`url(#grain-${id})`} opacity="0.45" />
      </g>
      {/* wobbly hand-inked frame */}
      <rect x="9" y="9" width="182" height="282" rx="10" fill="none" stroke="#8A7360" strokeWidth="1.4" opacity="0.55" filter={`url(#wc-${id})`} />
      <text x="100" y="263" textAnchor="middle" fontSize="20" fontStyle="italic" fontWeight="600" fill="#4A3A2E" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>{card.n}</text>
      <text x="100" y="282" textAnchor="middle" fontSize="10" letterSpacing="2" fill="#4A3A2E" opacity="0.5" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>· ✦ ·</text>
    </svg>
  );
}

function CardBack() {
  const id = "back";
  return (
    <svg viewBox="0 0 200 300" className="w-full h-full block">
      <WCDefs id={id} seed={31} />
      <rect width="200" height="300" rx="16" fill="#EFE6D6" />
      <g clipPath={`url(#clip-${id})`}>
        {/* indigo night wash covering the card, brushed edges left visible */}
        <g filter={`url(#bleed-${id})`}>
          <rect x="10" y="10" width="180" height="280" rx="12" fill="#3B2F5E" />
          <ellipse cx="100" cy="70" rx="90" ry="60" fill="#4A3A78" opacity="0.7" />
          <ellipse cx="60" cy="240" rx="70" ry="60" fill="#2C2248" opacity="0.8" />
        </g>
        <g filter={`url(#wc-${id})`}>
          <Sparkles seed={11} />
          <path d="M128 108 A48 48 0 1 0 128 192 A38 38 0 1 1 128 108 Z" fill={C.gold} />
          <Face x={98} y={148} s={0.7} mood="sleepy" />
        </g>
        <rect width="200" height="300" filter={`url(#grain-${id})`} opacity="0.35" />
      </g>
      <text x="100" y="252" textAnchor="middle" fontSize="14" letterSpacing="4" fontStyle="italic" fill="#D9C9A8" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>Pocket Tarot</text>
    </svg>
  );
}

/* ---------- flip card ---------- */
interface FlipCardProps {
  draw: Draw;
  flipped: boolean;
  onFlip: () => void;
  label: string | null;
  dealt: boolean;
  delay: number;
}

function FlipCard({ draw, flipped, onFlip, label, dealt, delay }: FlipCardProps) {
  return (
    <div className="flex flex-col items-center gap-2" style={{ opacity: dealt ? 1 : 0, transform: dealt ? "translateY(0)" : "translateY(24px)", transition: `opacity .45s ease ${delay}ms, transform .45s ease ${delay}ms` }}>
      {label && <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: C.lavender }}>{label}</span>}
      <button
        onClick={onFlip}
        aria-label={flipped ? draw.card.n : "Flip card"}
        className="relative w-32 sm:w-36 rounded-2xl focus:outline-none"
        style={{ aspectRatio: "2/3", perspective: "900px", boxShadow: "0 10px 24px rgba(0,0,0,0.35)" }}
      >
        <div className="flip-inner absolute inset-0" style={{ transformStyle: "preserve-3d", transition: "transform .6s cubic-bezier(.4,.1,.2,1.2)", transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}>
          <div className="absolute inset-0 rounded-2xl overflow-hidden" style={{ backfaceVisibility: "hidden" }}>
            <CardBack />
          </div>
          <div className="absolute inset-0 rounded-2xl overflow-hidden" style={{ backfaceVisibility: "hidden", transform: `rotateY(180deg) ${draw.reversed ? "rotate(180deg)" : ""}` }}>
            <CardFront card={draw.card} index={draw.index} />
          </div>
        </div>
      </button>
      {flipped && draw.reversed && <span className="text-xs font-semibold" style={{ color: C.blush }}>reversed ↺</span>}
    </div>
  );
}

/* ---------- main app ---------- */
export default function CuteTarot() {
  const [mode, setMode] = useState<1 | 3>(1);
  const [draws, setDraws] = useState<Draw[]>([]);
  const [flipped, setFlipped] = useState<boolean[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [dealt, setDealt] = useState(false);

  const drawCards = useCallback((count: number) => {
    const idx = [...DECK.keys()];
    for (let i = idx.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    const picked: Draw[] = idx.slice(0, count).map(i => ({ card: DECK[i], index: i, reversed: Math.random() < 0.3 }));
    setDraws(picked);
    setFlipped(Array(count).fill(false));
    setSelected(null);
    setDealt(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setDealt(true)));
  }, []);

  const flip = (i: number) => {
    setFlipped(f => f.map((v, j) => (j === i ? true : v)));
    setSelected(i);
  };

  const labels3 = ["Past", "Present", "Future"];
  const sel = selected != null && flipped[selected] ? draws[selected] : null;
  const allFlipped = draws.length > 0 && flipped.every(Boolean);

  return (
    <div className="min-h-screen w-full" style={{ background: `radial-gradient(1200px 600px at 50% -10%, ${C.nightSoft}, ${C.night})`, fontFamily: "'Quicksand', system-ui, sans-serif", color: C.cream }}>

      {/* ambient stars */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {[["8%","12%",0],["22%","30%",1.1],["78%","10%",0.4],["90%","34%",1.6],["64%","22%",0.8],["36%","8%",2],["12%","55%",1.3],["88%","62%",0.2]].map(([l,t,d],i)=>(
          <span key={i} className="twinkle absolute text-xs" style={{ left: l, top: t, animationDelay: `${d}s`, color: C.gold }}>✦</span>
        ))}
      </div>

      <div className="relative max-w-2xl mx-auto px-4 pb-16 pt-8">
        <header className="text-center mb-6">
          <div className="text-4xl mb-1" aria-hidden="true">🌙</div>
          <h1 className="text-4xl sm:text-5xl font-semibold italic" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: C.cream }}>Pocket Tarot</h1>
          <p className="mt-1 text-sm" style={{ color: C.lavender }}>the deck is cute · the wisdom is real(ish)</p>
        </header>

        {/* mode toggle */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex rounded-full p-1" style={{ background: "rgba(255,255,255,0.08)" }} role="group" aria-label="Spread type">
            {([{ n: 1, lbl: "Single card" }, { n: 3, lbl: "Past · Present · Future" }] as const).map(({ n, lbl }) => (
              <button key={n} onClick={() => { setMode(n); setDraws([]); setSelected(null); }}
                className="px-4 py-1.5 rounded-full text-sm font-semibold transition-colors"
                style={mode === n ? { background: C.gold, color: C.night } : { color: C.lavender }}>
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {/* stage */}
        {draws.length === 0 ? (
          <div className="flex flex-col items-center gap-6 py-6">
            <div className="relative w-36" style={{ aspectRatio: "2/3" }}>
              <div className="absolute inset-0 rounded-2xl overflow-hidden" style={{ transform: "rotate(-7deg) translateX(-10px)", opacity: 0.5 }}><CardBack /></div>
              <div className="absolute inset-0 rounded-2xl overflow-hidden" style={{ transform: "rotate(5deg) translateX(8px)", opacity: 0.75 }}><CardBack /></div>
              <div className="absolute inset-0 rounded-2xl overflow-hidden" style={{ boxShadow: "0 12px 28px rgba(0,0,0,0.4)" }}><CardBack /></div>
            </div>
            <button onClick={() => drawCards(mode)}
              className="px-8 py-3 rounded-full text-base font-bold transition-transform active:scale-95"
              style={{ background: C.gold, color: C.night, boxShadow: `0 6px 20px rgba(242,200,121,0.35)`, fontFamily: "'Quicksand', sans-serif" }}>
              Draw {mode === 3 ? "three cards" : "a card"} ✨
            </button>
            <p className="text-xs text-center max-w-xs" style={{ color: C.lavender }}>
              Take a breath, hold a question in mind, and tap when it feels right.
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6">
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {draws.map((d, i) => (
                <FlipCard key={`${d.index}-${i}`} draw={d} flipped={flipped[i]} onFlip={() => flip(i)}
                  label={mode === 3 ? labels3[i] : null} dealt={dealt} delay={i * 140} />
              ))}
            </div>
            {!allFlipped && <p className="text-xs" style={{ color: C.lavender }}>Tap a card to reveal it</p>}

            {/* meaning panel */}
            {sel && (
              <div className="w-full rounded-3xl p-5 sm:p-6" style={{ background: "rgba(255,246,232,0.96)", color: C.ink, boxShadow: "0 14px 40px rgba(0,0,0,0.35)" }}>
                <div className="flex items-baseline justify-between gap-3 flex-wrap">
                  <h2 className="text-2xl font-semibold italic" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                    {sel.card.n}{sel.reversed ? " (reversed)" : ""}
                  </h2>
                  {mode === 3 && selected != null && <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#9A7BD0" }}>{labels3[selected]}</span>}
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {sel.card.kw.map(k => (
                    <span key={k} className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "#EDE4FF", color: "#5B4390" }}>{k}</span>
                  ))}
                </div>
                <p className="mt-4 leading-relaxed text-sm sm:text-base">{sel.reversed ? sel.card.rv : sel.card.up}</p>
                <p className="mt-3 text-sm font-semibold" style={{ color: "#B0578D" }}>{sel.card.cute}</p>
              </div>
            )}

            <div className="flex gap-3">
              <button onClick={() => drawCards(mode)} className="px-6 py-2.5 rounded-full text-sm font-bold transition-transform active:scale-95"
                style={{ background: "rgba(255,255,255,0.1)", color: C.cream, border: `1.5px solid ${C.lavender}` }}>
                Shuffle & redraw 🔀
              </button>
            </div>
          </div>
        )}

        <footer className="mt-10 text-center text-xs" style={{ color: "rgba(185,167,224,0.6)" }}>
          For cozy reflection, not prediction · 22 Major Arcana, cute edition
        </footer>
      </div>
    </div>
  );
}
