import { useState } from "react";
import { DECK } from "../deck";
import { C } from "../palette";
import { playChime, playFlip } from "../sound";
import { CardFront } from "./Card";

const ROUND = 10;
const BEST_KEY = "pt-learn-best";

const buzz = (ms: number) => { try { navigator.vibrate?.(ms); } catch { /* not supported */ } };

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const groupOf = (i: number) => DECK[i].suit ?? "major";

interface Q {
  type: "name" | "meaning";
  card: number;      // deck index of the correct answer
  options: number[]; // deck indices, shuffled, includes card
}

/* distractors come from the same suit (or fellow majors) so guesses
   require actually knowing the card, not just its suit */
function makeRound(): Q[] {
  const picks = shuffle([...DECK.keys()]).slice(0, ROUND);
  return picks.map(card => {
    const peers = shuffle([...DECK.keys()].filter(i => i !== card && groupOf(i) === groupOf(card)));
    return {
      type: Math.random() < 0.5 ? "name" : "meaning",
      card,
      options: shuffle([card, ...peers.slice(0, 3)]),
    };
  });
}

function loadBest(): number {
  const n = Number(localStorage.getItem(BEST_KEY));
  return Number.isFinite(n) ? n : 0;
}

export function LearnView() {
  const [round, setRound] = useState<Q[]>(makeRound);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [best, setBest] = useState(loadBest);

  const q = round[idx];
  const card = DECK[q.card];
  const answered = picked !== null;

  const pick = (option: number) => {
    if (answered) return;
    buzz(10);
    if (option === q.card) { playChime(); setScore(s => s + 1); }
    else playFlip();
    setPicked(option);
  };

  const next = () => {
    if (idx + 1 >= ROUND) {
      const final = score;
      if (final > best) {
        setBest(final);
        try { localStorage.setItem(BEST_KEY, String(final)); } catch { /* fine */ }
      }
      setDone(true);
    } else {
      setIdx(i => i + 1);
      setPicked(null);
    }
  };

  const again = () => {
    setRound(makeRound());
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    const line =
      score === ROUND ? "Flawless! The deck has no secrets from you. 🌟" :
      score >= 7 ? "Impressive intuition — nearly fluent in tarot. ✨" :
      score >= 4 ? "A solid reading — the cards are becoming friends. 🌙" :
      "Every mystic starts somewhere. Browse the deck and try again! 🌱";
    return (
      <div className="flex flex-col items-center gap-4 py-8 text-center">
        <div className="text-4xl" aria-hidden="true">🎓</div>
        <h2 className="text-3xl font-semibold italic" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
          {score} / {ROUND}
        </h2>
        <p className="text-sm max-w-xs" style={{ color: C.lavender }}>{line}</p>
        <p className="text-xs" style={{ color: "rgba(185,167,224,0.7)" }}>Best round: {Math.max(best, score)} / {ROUND}</p>
        <button onClick={again}
          className="px-8 py-3 rounded-full text-base font-bold transition-transform active:scale-95"
          style={{ background: C.gold, color: C.night }}>
          Play again 🔁
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3 text-xs font-semibold" style={{ color: C.lavender }}>
        <span>Question {idx + 1} / {ROUND}</span>
        <span aria-hidden="true">·</span>
        <span>Score {score}</span>
        {best > 0 && <><span aria-hidden="true">·</span><span>Best {best}</span></>}
      </div>

      <p className="text-lg font-semibold italic text-center" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
        {q.type === "name" ? "Which card is this?" : "What does this card mean upright?"}
      </p>

      <div className="w-32 sm:w-40 rounded-2xl overflow-hidden" style={{ aspectRatio: "2/3", boxShadow: "0 10px 24px rgba(0,0,0,0.35)" }}>
        <CardFront card={card} index={q.card} idPrefix="q" hideName={q.type === "name"} />
      </div>
      {q.type === "meaning" && (
        <p className="text-sm font-semibold" style={{ color: C.gold }}>{card.n}</p>
      )}

      <div className="w-full max-w-md flex flex-col gap-2">
        {q.options.map(opt => {
          const isCorrect = opt === q.card;
          const isPicked = opt === picked;
          const bg = !answered ? "rgba(255,255,255,0.08)"
            : isCorrect ? C.gold
            : isPicked ? "rgba(246,168,188,0.25)"
            : "rgba(255,255,255,0.04)";
          const color = answered && isCorrect ? C.night : answered && !isPicked ? "rgba(255,246,232,0.55)" : C.cream;
          return (
            <button key={opt} onClick={() => pick(opt)} disabled={answered}
              className="quiz-option w-full px-4 py-2.5 rounded-2xl text-sm text-left transition-colors"
              style={{ background: bg, color, border: `1.5px solid ${answered && isPicked && !isCorrect ? C.blush : "rgba(185,167,224,0.3)"}`, fontWeight: q.type === "name" ? 600 : 500 }}>
              {q.type === "name" ? DECK[opt].n : DECK[opt].up}
            </button>
          );
        })}
      </div>

      {/* feedback + next, announced to screen readers */}
      <div aria-live="polite" className="w-full max-w-md flex flex-col items-center gap-3">
        {answered && (
          <>
            <p className="text-sm font-semibold text-center" style={{ color: picked === q.card ? C.gold : C.blush }}>
              {picked === q.card ? "Correct! ✨" : `It's ${card.n} — ${card.cute}`}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {card.kw.map(k => (
                <span key={k} className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "rgba(237,228,255,0.15)", color: C.lavender }}>{k}</span>
              ))}
            </div>
            <button onClick={next}
              className="px-6 py-2.5 rounded-full text-sm font-bold transition-transform active:scale-95"
              style={{ background: C.gold, color: C.night }}>
              {idx + 1 >= ROUND ? "See results 🎓" : "Next →"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
