import { useCallback, useState } from "react";
import { DECK } from "./deck";
import type { Draw } from "./deck";
import { C } from "./palette";
import { CardBack } from "./components/Card";
import { FlipCard } from "./components/FlipCard";
import { Gallery } from "./components/Gallery";

export default function CuteTarot() {
  const [view, setView] = useState<"draw" | "gallery">("draw");
  const [mode, setMode] = useState<1 | 3>(1);
  const [draws, setDraws] = useState<Draw[]>([]);
  const [flipped, setFlipped] = useState<boolean[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [dealt, setDealt] = useState(false);
  const [question, setQuestion] = useState("");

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
  const trimmedQuestion = question.trim();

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

        {/* view tabs */}
        <div className="flex justify-center mb-4">
          <div className="inline-flex rounded-full p-1" style={{ background: "rgba(255,255,255,0.08)" }} role="group" aria-label="View">
            {([{ v: "draw", lbl: "Draw ✨" }, { v: "gallery", lbl: "Browse deck 🃏" }] as const).map(({ v, lbl }) => (
              <button key={v} onClick={() => setView(v)}
                aria-pressed={view === v}
                className="px-4 py-1.5 rounded-full text-sm font-semibold transition-colors"
                style={view === v ? { background: C.lavender, color: C.night } : { color: C.lavender }}>
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {view === "gallery" ? (
          <Gallery />
        ) : (
          <>
            {/* mode toggle */}
            <div className="flex justify-center mb-6">
              <div className="inline-flex rounded-full p-1" style={{ background: "rgba(255,255,255,0.08)" }} role="group" aria-label="Spread type">
                {([{ n: 1, lbl: "Single card" }, { n: 3, lbl: "Past · Present · Future" }] as const).map(({ n, lbl }) => (
                  <button key={n} onClick={() => { setMode(n); setDraws([]); setSelected(null); }}
                    aria-pressed={mode === n}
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
                <label className="w-full max-w-xs flex flex-col items-center gap-1.5">
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: C.lavender }}>What's on your mind? (optional)</span>
                  <input
                    type="text"
                    value={question}
                    onChange={e => setQuestion(e.target.value)}
                    maxLength={120}
                    placeholder="Hold a question in your heart…"
                    className="w-full px-4 py-2.5 rounded-full text-sm text-center"
                    style={{ background: "rgba(255,255,255,0.1)", color: C.cream, border: `1.5px solid rgba(185,167,224,0.4)` }}
                  />
                </label>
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
                {trimmedQuestion && (
                  <p className="text-sm italic text-center max-w-md" style={{ color: C.lavender, fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.05rem" }}>
                    “{trimmedQuestion}”
                  </p>
                )}
                <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                  {draws.map((d, i) => (
                    <FlipCard key={`${d.index}-${i}`} draw={d} flipped={flipped[i]} onFlip={() => flip(i)}
                      label={mode === 3 ? labels3[i] : null} dealt={dealt} delay={i * 140} />
                  ))}
                </div>
                {!allFlipped && <p className="text-xs" style={{ color: C.lavender }}>Tap a card to reveal it</p>}

                {/* meaning panel — always-mounted live region so reveals are announced */}
                <div aria-live="polite" className="w-full">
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
                </div>

                <div className="flex gap-3">
                  <button onClick={() => drawCards(mode)} className="px-6 py-2.5 rounded-full text-sm font-bold transition-transform active:scale-95"
                    style={{ background: "rgba(255,255,255,0.1)", color: C.cream, border: `1.5px solid ${C.lavender}` }}>
                    Shuffle & redraw 🔀
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        <footer className="mt-10 text-center text-xs" style={{ color: "rgba(185,167,224,0.6)" }}>
          For cozy reflection, not prediction · 22 Major Arcana, cute edition
        </footer>
      </div>
    </div>
  );
}
