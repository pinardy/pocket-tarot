import { useEffect, useRef, useState } from "react";
import { correspondencesFor } from "../correspondences";
import { DECK } from "../deck";
import { LENORMAND } from "../lenormand";
import { C } from "../palette";
import { CardBack, CardFront } from "./Card";
import { PairOracle } from "./PairOracle";
import { playFlip } from "../sound";

const SECTION_TITLES: Record<string, string> = {
  major: "Major Arcana ✨",
  cups: "Cups ☕",
  wands: "Wands 🎇",
  swords: "Swords ⚔️",
  pentacles: "Pentacles 🪙",
};

const TAROT_SECTIONS = DECK.reduce<{ key: string; title: string; cards: { card: (typeof DECK)[number]; index: number }[] }[]>((acc, card, index) => {
  const key = card.suit ?? "major";
  let section = acc.find(s => s.key === key);
  if (!section) {
    section = { key, title: SECTION_TITLES[key], cards: [] };
    acc.push(section);
  }
  section.cards.push({ card, index });
  return acc;
}, []);

const LENORMAND_SECTIONS = [{
  key: "lenormand",
  title: "Lenormand 🗝️",
  cards: LENORMAND.map((card, index) => ({ card, index })),
}];

export function Gallery({ deck }: { deck: "tarot" | "lenormand" }) {
  const CARDS = deck === "tarot" ? DECK : LENORMAND;
  const SECTIONS = deck === "tarot" ? TAROT_SECTIONS : LENORMAND_SECTIONS;
  const [open, setOpen] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  /* the dialog's card starts face-down and flips over once the dialog mounts */
  useEffect(() => {
    if (open === null) {
      setRevealed(false);
      return;
    }
    playFlip();
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setRevealed(true)));
    return () => cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => {
    setOpen(null);
    triggerRef.current?.focus();
  };

  const card = open !== null ? CARDS[open] : null;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? SECTIONS.map(s => ({
        ...s,
        cards: s.cards.filter(({ card: c }) =>
          c.n.toLowerCase().includes(q) || c.kw.some(k => k.toLowerCase().includes(q))),
      })).filter(s => s.cards.length > 0)
    : SECTIONS;

  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-xs text-center max-w-xs" style={{ color: C.lavender }}>
        {deck === "tarot" ? "All 78 cards. Tap a card to read its meanings." : "All 36 cards. Tap a card to read its meaning."}
      </p>
      {deck === "lenormand" && <PairOracle />}
      <input
        type="search"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search cards… (name or keyword)"
        aria-label="Search cards by name or keyword"
        className="w-full max-w-xs px-4 py-2.5 rounded-full text-sm text-center"
        style={{ background: "rgba(255,255,255,0.1)", color: C.cream, border: "1.5px solid rgba(185,167,224,0.4)" }}
      />
      {filtered.length === 0 && (
        <p className="text-sm py-6" style={{ color: C.lavender }}>No cards match “{query.trim()}” 🌫️</p>
      )}
      {filtered.map(section => (
        <section key={section.key} className="w-full flex flex-col items-center gap-3">
          <h2 className="text-xl font-semibold italic" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: C.cream }}>
            {section.title}
          </h2>
          <ul className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 list-none p-0 m-0">
            {section.cards.map(({ card: c, index: i }) => (
              <li key={c.n} className="gallery-card">
                <button
                  onClick={e => { triggerRef.current = e.currentTarget; setOpen(i); }}
                  aria-label={`${c.n} — view meaning`}
                  className="block w-24 sm:w-28 rounded-xl overflow-hidden transition-transform hover:-translate-y-1 active:scale-95"
                  style={{ aspectRatio: "2/3", boxShadow: "0 6px 16px rgba(0,0,0,0.3)" }}
                >
                  <CardFront card={c} index={i} idPrefix="g" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {showTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="back-to-top fixed bottom-5 right-4 z-40 w-11 h-11 rounded-full text-lg font-bold transition-transform active:scale-95"
          style={{ background: C.lavender, color: C.night, boxShadow: "0 6px 18px rgba(0,0,0,0.4)" }}
        >
          ↑
        </button>
      )}

      {card && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={e => { if (e.target === e.currentTarget) close(); }}
          style={{ background: "rgba(20,12,36,0.7)", backdropFilter: "blur(3px)" }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={card.n}
            className="dialog-pop w-full max-w-md max-h-[85vh] overflow-y-auto rounded-3xl p-5 sm:p-6"
            style={{ background: "rgba(255,246,232,0.98)", color: C.ink, boxShadow: "0 18px 50px rgba(0,0,0,0.5)" }}
          >
            <div className="flex items-start gap-4">
              <div className="w-24 sm:w-28 shrink-0" style={{ aspectRatio: "2/3", perspective: "700px" }}>
                <div className="flip-inner relative w-full h-full" style={{ transformStyle: "preserve-3d", WebkitTransformStyle: "preserve-3d", transition: "transform .55s cubic-bezier(.4,.1,.2,1.2)", transform: revealed ? "rotateY(180deg)" : "rotateY(0deg)" }}>
                  <div className="absolute inset-0 rounded-xl overflow-hidden" style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", boxShadow: "0 6px 16px rgba(0,0,0,0.25)" }}>
                    <CardBack />
                  </div>
                  <div className="absolute inset-0 rounded-xl overflow-hidden" style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)", boxShadow: "0 6px 16px rgba(0,0,0,0.25)" }}>
                    <CardFront card={card} index={open!} idPrefix="d" />
                  </div>
                </div>
              </div>
              <div className="min-w-0">
                <h2 className="text-2xl font-semibold italic" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                  {card.num != null && <span className="not-italic text-sm font-bold align-middle mr-2 px-2 py-0.5 rounded-full" style={{ background: "#EDE4FF", color: "#5B4390" }}>№ {card.num}</span>}
                  {card.n}
                </h2>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {card.kw.map(k => (
                    <span key={k} className="text-xs font-semibold px-2.5 py-0.5 rounded-full" style={{ background: "#EDE4FF", color: "#5B4390" }}>{k}</span>
                  ))}
                </div>
                {correspondencesFor(card) && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {correspondencesFor(card)!.map(c => (
                      <span key={c} className="text-xs px-2.5 py-0.5 rounded-full" style={{ color: "#7A6899", border: "1px solid rgba(122,104,153,0.35)" }}>{c}</span>
                    ))}
                  </div>
                )}
                <p className="mt-3 text-sm font-semibold" style={{ color: "#B0578D" }}>{card.cute}</p>
              </div>
            </div>
            {card.combo ? (
              <>
                <h3 className="mt-4 text-xs font-bold uppercase tracking-widest" style={{ color: "#9A7BD0" }}>Meaning</h3>
                <p className="mt-1 leading-relaxed text-sm sm:text-base">{card.up}</p>
                <h3 className="mt-3 text-xs font-bold uppercase tracking-widest" style={{ color: "#9A7BD0" }}>With other cards</h3>
                <p className="mt-1 leading-relaxed text-sm sm:text-base">{card.combo}</p>
              </>
            ) : (
              <>
                <h3 className="mt-4 text-xs font-bold uppercase tracking-widest" style={{ color: "#9A7BD0" }}>Upright</h3>
                <p className="mt-1 leading-relaxed text-sm sm:text-base">{card.up}</p>
                <h3 className="mt-3 text-xs font-bold uppercase tracking-widest" style={{ color: "#9A7BD0" }}>Reversed ↺</h3>
                <p className="mt-1 leading-relaxed text-sm sm:text-base">{card.rv}</p>
              </>
            )}
            <div className="mt-5 text-center">
              <button
                ref={closeRef}
                onClick={close}
                className="px-6 py-2 rounded-full text-sm font-bold transition-transform active:scale-95"
                style={{ background: C.night, color: C.cream }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
