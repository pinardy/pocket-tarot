import { useState } from "react";
import { LENORMAND } from "../lenormand";
import { C } from "../palette";
import { playFlip } from "../sound";
import { CardFront } from "./Card";

/* Lenormand's whole art is reading cards in pairs: the first card is the
   subject, the second colours it. Pick any two and see the blend. */
export function PairOracle() {
  const [a, setA] = useState<number | "">("");
  const [b, setB] = useState<number | "">("");

  const randomPair = () => {
    const first = Math.floor(Math.random() * LENORMAND.length);
    let second = Math.floor(Math.random() * (LENORMAND.length - 1));
    if (second >= first) second++;
    playFlip();
    setA(first);
    setB(second);
  };

  const cardA = a === "" ? null : LENORMAND[a];
  const cardB = b === "" ? null : LENORMAND[b];

  const picker = (value: number | "", onPick: (v: number | "") => void, label: string) => (
    <div className="relative">
      <select
        value={value}
        onChange={e => onPick(e.target.value === "" ? "" : Number(e.target.value))}
        aria-label={label}
        className="appearance-none pl-3 pr-8 py-2 rounded-full text-xs font-semibold cursor-pointer max-w-[10rem]"
        style={{ background: "rgba(255,255,255,0.08)", color: C.cream, border: "1.5px solid rgba(185,167,224,0.4)" }}
      >
        <option value="" style={{ color: C.night, background: C.cream }}>{label}…</option>
        {LENORMAND.map((c, i) => (
          <option key={c.n} value={i} style={{ color: C.night, background: C.cream }}>{c.num}. {c.n}</option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs" style={{ color: C.lavender }} aria-hidden="true">▾</span>
    </div>
  );

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-3 rounded-3xl p-4 sm:p-5" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(185,167,224,0.2)" }}>
      <h2 className="text-xl font-semibold italic" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>Pair oracle 🔮</h2>
      <p className="text-xs text-center max-w-xs" style={{ color: C.lavender }}>
        Lenormand is read in pairs — the first card is the subject, the second colours it.
      </p>
      <div className="flex flex-wrap justify-center items-center gap-2">
        {picker(a, setA, "Subject")}
        <span className="text-sm" style={{ color: C.gold }} aria-hidden="true">+</span>
        {picker(b, setB, "Modifier")}
        <button onClick={randomPair}
          aria-label="Draw a random pair"
          className="px-3 py-2 rounded-full text-xs font-semibold transition-transform active:scale-95"
          style={{ background: "rgba(255,255,255,0.08)", color: C.gold, border: "1.5px solid rgba(185,167,224,0.25)" }}>
          🎲 Random
        </button>
      </div>

      {cardA && cardB && (
        <div className="flex flex-col items-center gap-3" aria-live="polite">
          <div className="flex justify-center gap-3">
            {[cardA, cardB].map((c, i) => (
              <div key={c.n} className="w-20 sm:w-24 rounded-xl overflow-hidden" style={{ aspectRatio: "2/3", boxShadow: "0 8px 20px rgba(0,0,0,0.35)" }}>
                <CardFront card={c} index={i === 0 ? (a as number) : (b as number)} idPrefix={`p${i}`} />
              </div>
            ))}
          </div>
          <p className="text-sm leading-relaxed text-center max-w-sm" style={{ color: C.cream }}>
            <span className="font-bold" style={{ color: C.gold }}>{cardA.n}</span> sets the subject — {cardA.kw.join(" · ")}.{" "}
            <span className="font-bold" style={{ color: C.gold }}>{cardB.n}</span> {cardB.combo}; here, it shades “{cardA.kw[0]}”.
          </p>
          <p className="text-xs italic text-center" style={{ color: C.lavender }}>
            Read as one phrase: {cardA.kw[0]}, {cardB.kw[0]}-flavoured.
          </p>
        </div>
      )}
    </div>
  );
}
