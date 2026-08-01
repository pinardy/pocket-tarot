import { memo } from "react";
import type { TarotCard } from "../deck";
import { C, CARD_BGS, SUIT_BGS } from "../palette";
import { CardArt, Face, Sparkles, WCDefs } from "../motifs";

/* memoized: the watercolor filter trees are the most expensive thing the app
   renders, and card props never change once mounted */
export const CardFront = memo(function CardFront({ card, index, idPrefix = "f", hideName = false }: { card: TarotCard; index: number; idPrefix?: string; hideName?: boolean }) {
  const tint = card.suit ? SUIT_BGS[card.suit] : CARD_BGS[index % CARD_BGS.length];
  const id = `${idPrefix}${index}`;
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
        <g filter={`url(#bleed-${id})`} opacity="0.4"><CardArt card={card} /></g>
        {/* the painted layer */}
        <g filter={`url(#wc-${id})`}>
          <Sparkles seed={index + 3} />
          <CardArt card={card} />
        </g>
        {/* paper tooth */}
        <rect width="200" height="300" filter={`url(#grain-${id})`} opacity="0.45" />
      </g>
      {/* wobbly hand-inked frame */}
      <rect x="9" y="9" width="182" height="282" rx="10" fill="none" stroke="#8A7360" strokeWidth="1.4" opacity="0.55" filter={`url(#wc-${id})`} />
      {card.num != null && (
        <g>
          <circle cx="28" cy="30" r="13" fill="#FBF6EC" stroke="#8A7360" strokeWidth="1.2" opacity="0.9" />
          <text x="28" y="35" textAnchor="middle" fontSize="13" fontWeight="600" fill="#4A3A2E" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>{card.num}</text>
        </g>
      )}
      <text x="100" y="263" textAnchor="middle" fontSize={hideName || card.n.length <= 15 ? 20 : 15} fontStyle="italic" fontWeight="600" fill="#4A3A2E" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>{hideName ? "✦ ? ✦" : card.n}</text>
      <text x="100" y="282" textAnchor="middle" fontSize="10" letterSpacing="2" fill="#4A3A2E" opacity="0.5" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>· ✦ ·</text>
    </svg>
  );
});

export const CardBack = memo(function CardBack() {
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
});
