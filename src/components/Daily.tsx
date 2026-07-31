import { useEffect, useMemo, useState } from "react";
import { C } from "../palette";
import { CardFront } from "./Card";
import { FlipCard } from "./FlipCard";
import { birthCards } from "../birthCards";
import { DECK } from "../deck";
import { dailyDraw, loadDaily, markSavedToJournal, recordFlip, todayKey } from "../daily";
import { saveEntry } from "../journal";
import { playChime } from "../sound";

const buzz = (ms: number) => { try { navigator.vibrate?.(ms); } catch { /* not supported */ } };

function BirthCards() {
  const [birthdate, setBirthdate] = useState(() => localStorage.getItem("pt-birthdate") ?? "");
  const result = useMemo(() => (birthdate ? birthCards(birthdate) : null), [birthdate]);

  const onChange = (v: string) => {
    setBirthdate(v);
    try {
      if (v) localStorage.setItem("pt-birthdate", v);
      else localStorage.removeItem("pt-birthdate");
    } catch { /* session-only */ }
  };

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-3 mt-8 pt-6" style={{ borderTop: "1px solid rgba(185,167,224,0.25)" }}>
      <h2 className="text-xl font-semibold italic" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>Your birth cards ✨</h2>
      <p className="text-xs text-center max-w-xs" style={{ color: C.lavender }}>
        Tarot numerology gives everyone a lifelong pair of Major Arcana. Enter your birthday to meet yours.
      </p>
      <input
        type="date"
        value={birthdate}
        onChange={e => onChange(e.target.value)}
        aria-label="Your birthdate"
        className="px-4 py-2 rounded-full text-sm text-center"
        style={{ background: "rgba(255,255,255,0.1)", color: C.cream, border: "1.5px solid rgba(185,167,224,0.4)", colorScheme: "dark" }}
      />
      {result && (
        <div className="flex flex-col items-center gap-3" aria-live="polite">
          <div className="flex justify-center gap-3">
            {result.cards.map(card => (
              <div key={card.n} className="flex flex-col items-center gap-1.5">
                <div className="w-20 sm:w-24 rounded-xl overflow-hidden" style={{ aspectRatio: "2/3", boxShadow: "0 8px 20px rgba(0,0,0,0.35)" }}>
                  <CardFront card={card} index={DECK.indexOf(card)} idPrefix="b" />
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm font-semibold text-center" style={{ color: C.gold }}>
            {result.cards.map(c => c.n).join(" · ")}
          </p>
          <p className="text-xs text-center max-w-xs" style={{ color: C.lavender }}>
            {result.total} reduces to {result.keys.join(" → ")} — these cards walk with you for life:{" "}
            {result.cards.map(c => c.kw[0]).join(", ")}.
          </p>
        </div>
      )}
    </div>
  );
}

export function Daily() {
  const [date] = useState(todayKey);
  const draw = useMemo(() => dailyDraw(date), [date]);
  const [flipped, setFlipped] = useState(() => loadDaily()?.flippedDate === date);
  const [streak, setStreak] = useState(() => loadDaily()?.streak ?? 0);
  const [saved, setSaved] = useState(() => loadDaily()?.savedDate === date);
  const [dealt, setDealt] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => requestAnimationFrame(() => setDealt(true)));
  }, []);

  const flip = () => {
    if (flipped) return;
    buzz(10);
    setFlipped(true);
    setStreak(recordFlip(date));
    playChime();
  };

  const saveToJournal = () => {
    saveEntry([draw], "Card of the day", "", "");
    markSavedToJournal(date);
    setSaved(true);
    buzz(10);
  };

  const prettyDate = new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });

  return (
    <div className="flex flex-col items-center gap-5 py-2">
      <div className="text-center">
        <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: C.lavender }}>{prettyDate}</p>
        <p className="mt-1 text-sm" style={{ color: C.lavender }}>
          {flipped ? "Today's card, same all day 🌙" : "One card chose you today. Tap to meet it."}
        </p>
      </div>

      <FlipCard draw={draw} flipped={flipped} onFlip={flip} label={null} dealt={dealt} delay={0} />

      {flipped && (
        <>
          {streak > 0 && (
            <p className="text-sm font-semibold" style={{ color: C.gold }}>
              {streak >= 2 ? `🔥 ${streak}-day streak — see you tomorrow` : "Day 1 of your daily ritual 🌱"}
            </p>
          )}

          <div aria-live="polite" className="w-full">
            <div className="w-full rounded-3xl p-5 sm:p-6" style={{ background: "rgba(255,246,232,0.96)", color: C.ink, boxShadow: "0 14px 40px rgba(0,0,0,0.35)" }}>
              <h2 className="text-2xl font-semibold italic" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                {draw.card.n}{draw.reversed ? " (reversed)" : ""}
              </h2>
              <div className="flex flex-wrap gap-2 mt-3">
                {draw.card.kw.map(k => (
                  <span key={k} className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "#EDE4FF", color: "#5B4390" }}>{k}</span>
                ))}
              </div>
              <p className="mt-4 leading-relaxed text-sm sm:text-base">{draw.reversed ? draw.card.rv : draw.card.up}</p>
              <p className="mt-3 text-sm font-semibold" style={{ color: "#B0578D" }}>{draw.card.cute}</p>
            </div>
          </div>

          {!saved ? (
            <button onClick={saveToJournal}
              className="px-6 py-2 rounded-full text-sm font-bold transition-transform active:scale-95"
              style={{ background: "rgba(255,255,255,0.1)", color: C.cream, border: `1.5px solid ${C.lavender}` }}>
              Save to journal ✍️
            </button>
          ) : (
            <p className="text-sm font-semibold" style={{ color: C.gold }}>Saved to your journal 🌟</p>
          )}
        </>
      )}

      <BirthCards />
    </div>
  );
}
