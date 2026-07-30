import { useEffect, useRef, useState } from "react";
import { DECK } from "../deck";
import { C } from "../palette";
import { CardFront } from "./Card";

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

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

  const card = open !== null ? DECK[open] : null;

  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-xs text-center max-w-xs" style={{ color: C.lavender }}>
        All 22 Major Arcana. Tap a card to read its meanings.
      </p>
      <ul className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 list-none p-0 m-0">
        {DECK.map((c, i) => (
          <li key={c.m}>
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
            className="w-full max-w-md max-h-[85vh] overflow-y-auto rounded-3xl p-5 sm:p-6"
            style={{ background: "rgba(255,246,232,0.98)", color: C.ink, boxShadow: "0 18px 50px rgba(0,0,0,0.5)" }}
          >
            <div className="flex items-start gap-4">
              <div className="w-24 sm:w-28 shrink-0 rounded-xl overflow-hidden" style={{ aspectRatio: "2/3", boxShadow: "0 6px 16px rgba(0,0,0,0.25)" }}>
                <CardFront card={card} index={open!} idPrefix="d" />
              </div>
              <div className="min-w-0">
                <h2 className="text-2xl font-semibold italic" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>{card.n}</h2>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {card.kw.map(k => (
                    <span key={k} className="text-xs font-semibold px-2.5 py-0.5 rounded-full" style={{ background: "#EDE4FF", color: "#5B4390" }}>{k}</span>
                  ))}
                </div>
                <p className="mt-3 text-sm font-semibold" style={{ color: "#B0578D" }}>{card.cute}</p>
              </div>
            </div>
            <h3 className="mt-4 text-xs font-bold uppercase tracking-widest" style={{ color: "#9A7BD0" }}>Upright</h3>
            <p className="mt-1 leading-relaxed text-sm sm:text-base">{card.up}</p>
            <h3 className="mt-3 text-xs font-bold uppercase tracking-widest" style={{ color: "#9A7BD0" }}>Reversed ↺</h3>
            <p className="mt-1 leading-relaxed text-sm sm:text-base">{card.rv}</p>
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
