import { useMemo } from "react";
import type { JSX } from "react";
import type { MotifKey, Mood } from "./deck";
import { C } from "./palette";

/* ---------- kawaii face ---------- */
export function Face({ x = 0, y = 0, s = 1, mood = "happy" }: { x?: number; y?: number; s?: number; mood?: Mood }) {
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

export function Sparkles({ seed = 1 }: { seed?: number }) {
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
export function Motif({ m }: { m: MotifKey }): JSX.Element | null {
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
export function WCDefs({ id, seed = 0 }: { id: string; seed?: number }) {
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
