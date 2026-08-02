import type { Draw } from "../deck";
import { LENORMAND } from "../lenormand";
import { C } from "../palette";
import { CardBack, CardFront } from "./Card";

/* The Grand Tableau: all 36 Lenormand cards dealt into a 9×4 grid. Each
   position is a "house" named for the card that lives there in deck order —
   a card is read through the lens of its house, then coloured by its
   flipped neighbours (the same pair logic the Pair Oracle uses). */

const COLS = 9;

const DIRS: [number, string][] = [
  [-1, "to the left"],
  [+1, "to the right"],
  [-COLS, "above"],
  [+COLS, "below"],
];

function neighbours(p: number): [number, string][] {
  const c = p % COLS;
  return DIRS.filter(([d]) => {
    const q = p + d;
    if (q < 0 || q >= 36) return false;
    if (d === -1 && c === 0) return false;
    if (d === +1 && c === COLS - 1) return false;
    return true;
  }).map(([d, dir]) => [p + d, dir]);
}

const houseName = (p: number) => LENORMAND[p].n.replace(/^The /, "");

interface GrandTableauProps {
  draws: Draw[];
  flipped: boolean[];
  selected: number | null;
  dealt: boolean;
  onFlip: (i: number) => void;
  onRevealAll: () => void;
}

export function GrandTableau({ draws, flipped, selected, dealt, onFlip, onRevealAll }: GrandTableauProps) {
  const allFlipped = flipped.every(Boolean);
  const sel = selected != null && flipped[selected] ? draws[selected] : null;
  const manPos = draws.findIndex(d => d.card.num === 28);
  const womanPos = draws.findIndex(d => d.card.num === 29);

  return (
    <div className="w-full flex flex-col items-center gap-5">
      {/* the tableau — scrolls sideways on narrow screens so cards stay tappable */}
      <div className="w-full overflow-x-auto pb-1">
        <div className="grid grid-cols-9 gap-1.5 sm:gap-2 mx-auto" style={{ minWidth: "480px", maxWidth: "560px" }}>
          {draws.map((d, i) => (
            <button
              key={`${d.index}-${i}`}
              onClick={() => onFlip(i)}
              aria-label={flipped[i] ? `${d.card.n} in the house of ${houseName(i)}` : `Flip the card in the house of ${houseName(i)}`}
              className="relative w-full rounded-md"
              style={{
                aspectRatio: "2/3", perspective: "500px",
                opacity: dealt ? 1 : 0, transform: dealt ? "none" : "translateY(14px)",
                transition: `opacity .35s ease ${i * 25}ms, transform .35s ease ${i * 25}ms`,
                outline: selected === i && flipped[i] ? `2px solid ${C.gold}` : "none", outlineOffset: "1px",
              }}
            >
              <div className="flip-inner absolute inset-0" style={{ transformStyle: "preserve-3d", WebkitTransformStyle: "preserve-3d", transition: "transform .5s cubic-bezier(.4,.1,.2,1.15)", transform: flipped[i] ? "rotateY(180deg)" : "rotateY(0deg)" }}>
                <div className="absolute inset-0 rounded-md overflow-hidden" style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
                  <CardBack />
                </div>
                <div className="absolute inset-0 rounded-md overflow-hidden" style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                  <CardFront card={d.card} index={d.index} idPrefix={`gt${i}-`} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {!allFlipped && (
        <div className="flex flex-col items-center gap-2">
          <p className="text-xs" style={{ color: C.lavender }}>Tap cards to reveal them — or lay the whole tableau at once</p>
          <button onClick={onRevealAll}
            className="px-5 py-2 rounded-full text-sm font-bold transition-transform active:scale-95"
            style={{ background: "rgba(255,255,255,0.1)", color: C.gold, border: `1.5px solid rgba(185,167,224,0.4)` }}>
            Reveal all 36 ✨
          </button>
        </div>
      )}

      {/* significators anchor the whole reading */}
      {allFlipped && manPos >= 0 && womanPos >= 0 && (
        <p className="text-sm text-center max-w-md" style={{ color: C.gold }}>
          The Man rests in the house of <b>{houseName(manPos)}</b> · The Woman in the house of <b>{houseName(womanPos)}</b>.
          Whichever is you, read the cards around it closest.
        </p>
      )}

      {/* house reading for the selected card */}
      <div aria-live="polite" className="w-full">
        {sel && selected != null && (
          <div className="w-full rounded-3xl p-5 sm:p-6" style={{ background: "rgba(255,246,232,0.96)", color: C.ink, boxShadow: "0 14px 40px rgba(0,0,0,0.35)" }}>
            <div className="flex items-start gap-4">
              <div className="w-20 sm:w-24 shrink-0 rounded-xl overflow-hidden" style={{ aspectRatio: "2/3", boxShadow: "0 6px 16px rgba(0,0,0,0.25)" }}>
                <CardFront card={sel.card} index={sel.index} idPrefix="gtd" />
              </div>
              <div className="min-w-0">
                <h2 className="text-2xl font-semibold italic" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>{sel.card.n}</h2>
                <p className="text-xs font-bold uppercase tracking-widest mt-1" style={{ color: "#9A7BD0" }}>
                  house {selected + 1} · {houseName(selected)}
                </p>
                <p className="mt-2 text-xs sm:text-sm" style={{ color: "#7A6899" }}>
                  This house asks about {LENORMAND[selected].kw.join(", ")} — read {sel.card.n} through that lens.
                </p>
              </div>
            </div>
            <p className="mt-4 leading-relaxed text-sm sm:text-base">{sel.card.up}</p>

            {(() => {
              const shown = neighbours(selected).filter(([q]) => flipped[q]);
              if (shown.length === 0) return <p className="mt-3 text-xs italic" style={{ color: "#7A6899" }}>Its neighbours are still face down…</p>;
              return (
                <div className="mt-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest" style={{ color: "#9A7BD0" }}>Coloured by its neighbours</h3>
                  <ul className="mt-1.5 flex flex-col gap-1 list-none p-0 m-0">
                    {shown.map(([q, dir]) => (
                      <li key={q} className="text-xs sm:text-sm" style={{ color: "#5B4A75" }}>
                        <button onClick={() => onFlip(q)} className="font-bold underline decoration-dotted underline-offset-2" style={{ color: "#5B4390" }}>{draws[q].card.n}</button>
                        {" "}({dir}) {draws[q].card.combo}.
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })()}
            <p className="mt-3 text-sm font-semibold" style={{ color: "#B0578D" }}>{sel.card.cute}</p>
          </div>
        )}
      </div>
    </div>
  );
}
