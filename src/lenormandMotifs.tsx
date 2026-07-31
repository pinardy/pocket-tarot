import type { JSX } from "react";
import type { MotifKey } from "./deck";
import { C } from "./palette";
import { Face } from "./motifs";

/* ---------- Lenormand symbol motifs ----------
   Same 200x300 canvas and kawaii voice as the Major Arcana art.
   Sun, Moon and Stars reuse the tarot motifs, so they're absent here. */
export const LEN_MOTIFS: Partial<Record<MotifKey, () => JSX.Element>> = {
  lrider: () => (
    <g>
      <path d="M78 205 Q80 150 108 128 L132 128 Q140 160 132 205 Z" fill="#fff" />
      <ellipse cx="118" cy="120" rx="26" ry="19" fill="#fff" />
      <ellipse cx="142" cy="128" rx="13" ry="9" fill="#FFE9B8" />
      <path d="M104 104 L110 88 L118 102 Z" fill="#fff" />
      {[0, 1, 2].map(i => <circle key={i} cx={92 - i * 6} cy={132 + i * 18} r="8" fill={C.blush} />)}
      <Face x={116} y={120} s={0.5} />
      <path d="M52 120 h16 M46 138 h14 M54 156 h12" stroke={C.gold} strokeWidth="3" strokeLinecap="round" />
    </g>),
  lclover: () => (
    <g>
      {[[84, 122], [116, 122], [84, 154], [116, 154]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="19" fill="#8FCB8A" />)}
      <path d="M100 168 Q96 195 88 208" fill="none" stroke="#6FA96C" strokeWidth="5" strokeLinecap="round" />
      <Face x={100} y={136} s={0.6} />
    </g>),
  lship: () => (
    <g>
      <path d="M58 188 L142 188 L128 212 L72 212 Z" fill="#C9A26B" />
      <line x1="100" y1="188" x2="100" y2="112" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
      <path d="M104 116 L104 172 L144 162 Z" fill="#fff" />
      <path d="M96 122 L96 168 L66 160 Z" fill="#FFE9B8" />
      <path d="M100 112 l14 5 l-14 5 Z" fill={C.blush} />
      <path d="M44 216 q14 -8 28 0 q14 8 28 0 q14 -8 28 0 q14 8 28 0" fill="none" stroke="#9FD8F5" strokeWidth="5" strokeLinecap="round" />
      <Face x={100} y={198} s={0.5} />
    </g>),
  lhouse: () => (
    <g>
      <rect x="68" y="148" width="64" height="62" rx="6" fill="#FFE9B8" />
      <path d="M58 150 L100 110 L142 150 Z" fill={C.lavender} />
      <rect x="90" y="182" width="20" height="28" rx="9" fill={C.ink} />
      <rect x="117" y="122" width="10" height="18" rx="3" fill={C.ink} />
      <path d="M122 118 q6 -10 0 -18" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <Face x={100} y={164} s={0.55} />
    </g>),
  ltree: () => (
    <g>
      <rect x="93" y="168" width="14" height="46" rx="6" fill="#C9A26B" />
      <circle cx="100" cy="128" r="32" fill="#8FCB8A" />
      <circle cx="76" cy="148" r="21" fill="#8FCB8A" />
      <circle cx="124" cy="148" r="21" fill="#8FCB8A" />
      <circle cx="118" cy="118" r="4" fill={C.blush} />
      <circle cx="82" cy="132" r="4" fill={C.blush} />
      <Face x={100} y={132} s={0.6} />
    </g>),
  lclouds: () => (
    <g>
      <ellipse cx="82" cy="126" rx="36" ry="24" fill="#fff" />
      <ellipse cx="56" cy="134" rx="20" ry="15" fill="#fff" />
      <ellipse cx="108" cy="134" rx="22" ry="16" fill="#fff" />
      <Face x={82} y={126} s={0.55} />
      <ellipse cx="126" cy="172" rx="30" ry="20" fill={C.lavender} />
      <ellipse cx="150" cy="178" rx="17" ry="13" fill={C.lavender} />
      <Face x={126} y={172} s={0.45} mood="worried" />
    </g>),
  lsnake: () => (
    <g>
      <path d="M62 112 C138 112 62 150 128 150 C160 150 150 186 118 186 L92 186" fill="none" stroke="#8FCB8A" strokeWidth="12" strokeLinecap="round" />
      <circle cx="88" cy="186" r="13" fill="#8FCB8A" />
      <path d="M76 186 l-10 -4 M76 186 l-10 4" stroke={C.blush} strokeWidth="2.5" strokeLinecap="round" />
      <Face x={90} y={184} s={0.4} />
    </g>),
  lcoffin: () => (
    <g>
      <path d="M74 150 L126 150 L120 214 L80 214 Z" fill={C.lavender} />
      <rect x="70" y="140" width="60" height="14" rx="7" fill="#B9A7E0" />
      <path d="M86 176 h28 M100 162 v28" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <path d="M88 122 C82 106 96 96 102 104 C108 96 122 106 116 122 L112 118 L108 124 L102 118 L96 124 L92 118 Z" fill="#fff" opacity="0.95" />
      <Face x={102} y={110} s={0.35} mood="sleepy" />
    </g>),
  lbouquet: () => (
    <g>
      {([[78, 122], [110, 108], [128, 134]] as const).map(([x, y], i) => (
        <g key={i}>
          {[0, 72, 144, 216, 288].map(a => (
            <circle key={a} cx={x + 11 * Math.cos((a * Math.PI) / 180)} cy={y + 11 * Math.sin((a * Math.PI) / 180)} r="7" fill={i === 1 ? C.blush : "#FFD9E3"} />
          ))}
          <circle cx={x} cy={y} r="7" fill={C.gold} />
        </g>
      ))}
      <path d="M80 132 L100 188 M110 120 L102 188 M126 144 L104 188" stroke="#6FA96C" strokeWidth="4" strokeLinecap="round" />
      <path d="M100 190 l-12 8 l4 -12 Z M104 190 l12 8 l-4 -12 Z" fill={C.blush} />
    </g>),
  lscythe: () => (
    <g>
      <path d="M64 118 Q118 92 152 136 Q118 116 74 132 Z" fill="#EDEAF6" stroke={C.lavender} strokeWidth="2" />
      <line x1="84" y1="126" x2="122" y2="210" stroke="#C9A26B" strokeWidth="6" strokeLinecap="round" />
      <line x1="104" y1="168" x2="118" y2="162" stroke="#C9A26B" strokeWidth="5" strokeLinecap="round" />
      <path d="M148 108 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 Z" fill={C.gold} />
    </g>),
  lwhip: () => (
    <g>
      <line x1="66" y1="206" x2="94" y2="150" stroke="#C9A26B" strokeWidth="7" strokeLinecap="round" />
      <path d="M94 150 Q112 100 134 128 Q150 148 138 112 Q132 94 152 104" fill="none" stroke={C.blush} strokeWidth="5" strokeLinecap="round" />
      <circle cx="66" cy="208" r="6" fill={C.gold} />
    </g>),
  lbirds: () => (
    <g>
      <ellipse cx="80" cy="138" rx="17" ry="15" fill="#fff" />
      <path d="M66 132 q-10 -6 -8 -16 q10 2 12 10" fill="#fff" />
      <path d="M95 138 l12 -4 l-12 -4 Z" fill={C.gold} />
      <Face x={80} y={136} s={0.4} />
      <ellipse cx="124" cy="164" rx="15" ry="13" fill="#FFE9B8" />
      <path d="M137 158 l11 -3 l-11 -4 Z" fill={C.gold} />
      <Face x={123} y={162} s={0.35} mood="open" />
      <path d="M96 108 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z" fill={C.gold} />
      <path d="M142 130 l2 4 l4 2 l-4 2 l-2 4 l-2 -4 l-4 -2 l4 -2 Z" fill="#fff" />
    </g>),
  lchild: () => (
    <g>
      <circle cx="100" cy="126" r="20" fill="#FFE9B8" />
      <path d="M88 110 q12 -10 24 0" fill="none" stroke="#C9A26B" strokeWidth="4" strokeLinecap="round" />
      <rect x="82" y="146" width="36" height="44" rx="15" fill={C.blush} />
      <Face x={100} y={126} s={0.55} />
      <line x1="120" y1="150" x2="138" y2="122" stroke={C.lavender} strokeWidth="2.5" />
      <path d="M138 110 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 Z" fill={C.gold} />
    </g>),
  lfox: () => (
    <g>
      <path d="M70 122 L78 96 L96 114 Z" fill="#F0A868" />
      <path d="M130 122 L122 96 L104 114 Z" fill="#F0A868" />
      <circle cx="100" cy="140" r="28" fill="#F0A868" />
      <ellipse cx="100" cy="152" rx="13" ry="9" fill="#fff" />
      <Face x={100} y={138} s={0.7} />
      <path d="M132 158 q18 6 12 24" fill="none" stroke="#F0A868" strokeWidth="9" strokeLinecap="round" />
      <circle cx="144" cy="184" r="6" fill="#fff" />
    </g>),
  lbear: () => (
    <g>
      <circle cx="76" cy="112" r="11" fill="#C9A26B" />
      <circle cx="124" cy="112" r="11" fill="#C9A26B" />
      <circle cx="100" cy="140" r="31" fill="#C9A26B" />
      <ellipse cx="100" cy="153" rx="14" ry="10" fill="#FFE9B8" />
      <Face x={100} y={136} s={0.75} />
      <ellipse cx="100" cy="150" rx="4" ry="3" fill={C.ink} />
    </g>),
  lstork: () => (
    <g>
      <line x1="94" y1="212" x2="94" y2="172" stroke={C.blush} strokeWidth="4" strokeLinecap="round" />
      <line x1="108" y1="212" x2="108" y2="172" stroke={C.blush} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="100" cy="156" rx="24" ry="18" fill="#fff" />
      <path d="M118 148 Q134 130 122 108" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      <circle cx="120" cy="104" r="9" fill="#fff" />
      <path d="M128 102 l16 3 l-16 4 Z" fill={C.gold} />
      <circle cx="118" cy="102" r="2.2" fill={C.ink} />
      <ellipse cx="113" cy="107" rx="3" ry="2" fill={C.blush} opacity="0.7" />
      <path d="M84 150 q-8 8 -2 16" fill="none" stroke="#EDEAF6" strokeWidth="5" strokeLinecap="round" />
    </g>),
  ldog: () => (
    <g>
      <ellipse cx="72" cy="122" rx="11" ry="18" fill="#C9A26B" transform="rotate(18 72 122)" />
      <ellipse cx="128" cy="122" rx="11" ry="18" fill="#C9A26B" transform="rotate(-18 128 122)" />
      <circle cx="100" cy="140" r="28" fill="#FFE9B8" />
      <Face x={100} y={136} s={0.7} />
      <ellipse cx="100" cy="150" rx="5" ry="4" fill={C.ink} />
      <path d="M78 164 q22 12 44 0" fill="none" stroke={C.gold} strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="172" r="5" fill={C.gold} />
    </g>),
  ltower: () => (
    <g>
      <rect x="82" y="112" width="36" height="98" rx="5" fill="#fff" />
      <rect x="76" y="102" width="10" height="12" rx="2" fill={C.lavender} />
      <rect x="95" y="102" width="10" height="12" rx="2" fill={C.lavender} />
      <rect x="114" y="102" width="10" height="12" rx="2" fill={C.lavender} />
      <rect x="94" y="124" width="12" height="10" rx="4" fill={C.gold} />
      <rect x="94" y="186" width="12" height="10" rx="4" fill={C.gold} />
      <Face x={100} y={156} s={0.5} />
    </g>),
  lgarden: () => (
    <g>
      <path d="M64 176 h72 v8 a36 22 0 0 1 -72 0 Z" fill="#fff" />
      <ellipse cx="100" cy="176" rx="36" ry="7" fill="#9FD8F5" />
      <rect x="94" y="140" width="12" height="34" rx="5" fill="#EDEAF6" />
      <ellipse cx="100" cy="140" rx="16" ry="5" fill="#9FD8F5" />
      <path d="M88 138 q-10 -12 -2 -24 M112 138 q10 -12 2 -24" fill="none" stroke="#9FD8F5" strokeWidth="4" strokeLinecap="round" />
      {([[60, 206], [140, 206], [74, 216], [126, 216]] as const).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill={i % 2 ? C.blush : C.gold} />
      ))}
    </g>),
  lmountain: () => (
    <g>
      <path d="M42 210 L100 108 L158 210 Z" fill="#B9C4D8" />
      <path d="M100 108 L120 142 L80 142 Z" fill="#fff" />
      <Face x={100} y={172} s={0.7} mood="sleepy" />
      <circle cx="140" cy="120" r="3" fill="#fff" />
      <circle cx="62" cy="132" r="2.5" fill="#fff" />
    </g>),
  lcrossroad: () => (
    <g>
      <path d="M100 214 C100 178 82 150 66 116" fill="none" stroke="#E8D9BF" strokeWidth="13" strokeLinecap="round" />
      <path d="M100 214 C100 178 118 150 134 116" fill="none" stroke="#E8D9BF" strokeWidth="13" strokeLinecap="round" />
      <line x1="100" y1="160" x2="100" y2="120" stroke="#C9A26B" strokeWidth="4" strokeLinecap="round" />
      <path d="M100 122 h-24 l-6 6 l6 6 h24 Z" fill={C.gold} />
      <path d="M100 138 h24 l6 6 l-6 6 h-24 Z" fill={C.blush} />
    </g>),
  lmice: () => (
    <g>
      <ellipse cx="82" cy="160" rx="18" ry="13" fill="#CFC4E8" />
      <circle cx="70" cy="148" r="6" fill="#CFC4E8" />
      <circle cx="86" cy="146" r="6" fill="#CFC4E8" />
      <circle cx="72" cy="158" r="2" fill={C.ink} />
      <path d="M99 164 q14 -2 12 12" fill="none" stroke="#CFC4E8" strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="128" cy="182" rx="15" ry="11" fill="#BFB2DE" />
      <circle cx="118" cy="172" r="5" fill="#BFB2DE" />
      <circle cx="131" cy="170" r="5" fill="#BFB2DE" />
      <circle cx="120" cy="180" r="1.8" fill={C.ink} />
      <path d="M142 186 q12 -2 10 10" fill="none" stroke="#BFB2DE" strokeWidth="3" strokeLinecap="round" />
      {([[104, 128], [92, 118], [114, 114]] as const).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill={C.gold} />)}
    </g>),
  lheart: () => (
    <g>
      <path d="M100 190 C60 160 52 122 76 110 C92 102 100 118 100 126 C100 118 108 102 124 110 C148 122 140 160 100 190 Z" fill={C.blush} />
      <Face x={100} y={138} s={0.7} />
      <path d="M132 100 l2.5 6 l6 2.5 l-6 2.5 l-2.5 6 l-2.5 -6 l-6 -2.5 l6 -2.5 Z" fill={C.gold} />
    </g>),
  lring: () => (
    <g>
      <circle cx="100" cy="156" r="34" fill="none" stroke={C.gold} strokeWidth="11" />
      <path d="M100 96 L114 110 L100 124 L86 110 Z" fill={C.blush} />
      <path d="M100 102 L108 110 L100 118 L92 110 Z" fill="#FFD9E3" />
      <circle cx="128" cy="132" r="3" fill="#fff" />
    </g>),
  lbook: () => (
    <g>
      <path d="M100 128 Q72 116 56 126 L56 188 Q76 178 100 188 Z" fill="#fff" />
      <path d="M100 128 Q128 116 144 126 L144 188 Q124 178 100 188 Z" fill="#FFE9B8" />
      <line x1="100" y1="128" x2="100" y2="188" stroke={C.ink} strokeWidth="3" />
      <path d="M66 138 q16 -6 26 0 M66 152 q16 -6 26 0 M66 166 q16 -6 26 0" fill="none" stroke={C.lavender} strokeWidth="2.5" strokeLinecap="round" />
      <rect x="118" y="112" width="8" height="26" rx="3" fill={C.blush} />
    </g>),
  lletter: () => (
    <g>
      <rect x="62" y="128" width="76" height="52" rx="7" fill="#fff" />
      <path d="M64 132 L100 162 L136 132" fill="none" stroke={C.lavender} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M100 172 C93 165 91 157 96 154 C99 152 100 156 100 157 C100 156 101 152 104 154 C109 157 107 165 100 172 Z" fill={C.blush} />
      <path d="M146 112 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z" fill={C.gold} />
    </g>),
  lman: () => (
    <g>
      <circle cx="100" cy="122" r="20" fill="#FFE9B8" />
      <path d="M82 112 q18 -14 36 0 l0 -8 q-18 -10 -36 0 Z" fill="#C9A26B" />
      <path d="M72 208 Q72 152 100 148 Q128 152 128 208 Z" fill={C.nightSoft} />
      <path d="M92 154 L100 160 L108 154 L104 166 L96 166 Z" fill={C.gold} />
      <Face x={100} y={124} s={0.55} />
    </g>),
  lwoman: () => (
    <g>
      <circle cx="78" cy="104" r="9" fill="#C9A26B" />
      <circle cx="122" cy="104" r="9" fill="#C9A26B" />
      <circle cx="100" cy="122" r="20" fill="#FFE9B8" />
      <path d="M82 110 q18 -12 36 0 l-2 -10 q-16 -8 -32 0 Z" fill="#C9A26B" />
      <path d="M72 208 Q72 152 100 148 Q128 152 128 208 Z" fill={C.blush} />
      <circle cx="100" cy="156" r="4" fill={C.gold} />
      <Face x={100} y={124} s={0.55} />
    </g>),
  llily: () => (
    <g>
      <ellipse cx="100" cy="122" rx="13" ry="28" fill="#fff" />
      <ellipse cx="80" cy="132" rx="12" ry="24" fill="#fff" transform="rotate(-30 80 132)" />
      <ellipse cx="120" cy="132" rx="12" ry="24" fill="#fff" transform="rotate(30 120 132)" />
      <line x1="100" y1="140" x2="100" y2="118" stroke={C.gold} strokeWidth="3" strokeLinecap="round" />
      <circle cx="100" cy="114" r="3.5" fill={C.gold} />
      <path d="M100 152 L100 212" stroke="#6FA96C" strokeWidth="5" strokeLinecap="round" />
      <path d="M100 186 q-18 -4 -24 -18 q18 0 24 12" fill="#8FCB8A" />
    </g>),
  lkey: () => (
    <g>
      <circle cx="100" cy="118" r="17" fill="none" stroke={C.gold} strokeWidth="9" />
      <rect x="95" y="134" width="10" height="64" rx="4" fill={C.gold} />
      <rect x="105" y="172" width="17" height="9" rx="4" fill={C.gold} />
      <rect x="105" y="186" width="13" height="9" rx="4" fill={C.gold} />
      <path d="M62 148 l2.5 6 l6 2.5 l-6 2.5 l-2.5 6 l-2.5 -6 l-6 -2.5 l6 -2.5 Z" fill="#fff" />
    </g>),
  lfish: () => (
    <g>
      <ellipse cx="104" cy="148" rx="32" ry="21" fill="#9FD8F5" />
      <path d="M74 148 L52 132 L58 148 L52 164 Z" fill="#9FD8F5" />
      <path d="M104 128 q6 -10 16 -8 q-2 10 -10 12 Z" fill="#7FC4EA" />
      <Face x={112} y={146} s={0.5} />
      <circle cx="146" cy="120" r="4" fill="#CDEBFA" />
      <circle cx="152" cy="132" r="3" fill="#CDEBFA" />
      <circle cx="60" cy="186" r="3.5" fill="#CDEBFA" />
    </g>),
  lanchor: () => (
    <g>
      <circle cx="100" cy="106" r="9" fill="none" stroke={C.gold} strokeWidth="6" />
      <rect x="96" y="114" width="8" height="72" rx="4" fill={C.gold} />
      <rect x="78" y="130" width="44" height="7" rx="3.5" fill={C.gold} />
      <path d="M62 176 Q100 214 138 176" fill="none" stroke={C.gold} strokeWidth="9" strokeLinecap="round" />
      <path d="M62 176 l-8 14 l16 -2 Z M138 176 l8 14 l-16 -2 Z" fill={C.gold} />
    </g>),
  lcross: () => (
    <g>
      <circle cx="100" cy="150" r="52" fill={C.gold} opacity="0.15" />
      <rect x="91" y="106" width="18" height="90" rx="6" fill="#C9A26B" />
      <rect x="69" y="132" width="62" height="18" rx="6" fill="#C9A26B" />
      <circle cx="100" cy="141" r="7" fill={C.blush} />
      <circle cx="100" cy="141" r="3" fill="#FFD9E3" />
    </g>),
};
