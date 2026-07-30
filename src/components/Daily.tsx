import { useEffect, useMemo, useState } from "react";
import { C } from "../palette";
import { FlipCard } from "./FlipCard";
import { dailyDraw, loadDaily, markSavedToJournal, recordFlip, todayKey } from "../daily";
import { saveEntry } from "../journal";
import { playChime } from "../sound";

const buzz = (ms: number) => { try { navigator.vibrate?.(ms); } catch { /* not supported */ } };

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
    </div>
  );
}
