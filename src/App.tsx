import { lazy, Suspense, useCallback, useState } from "react";
import type { CSSProperties } from "react";
import { DECK } from "./deck";
import type { Draw } from "./deck";
import { LENORMAND } from "./lenormand";
import { C } from "./palette";
import { CardBack } from "./components/Card";
import { FlipCard } from "./components/FlipCard";
import { GrandTableau } from "./components/GrandTableau";
import { saveEntry } from "./journal";
import { moonPhase } from "./moon";
import { playFlip, playShuffle, setSoundEnabled, soundEnabled } from "./sound";
import { yesNoVerdict } from "./yesno";

/* secondary views load on first visit, keeping the initial bundle lean;
   the PNG exporter (which drags in react-dom/server) loads on demand too */
const Daily = lazy(() => import("./components/Daily").then(m => ({ default: m.Daily })));
const Gallery = lazy(() => import("./components/Gallery").then(m => ({ default: m.Gallery })));
const JournalView = lazy(() => import("./components/JournalView").then(m => ({ default: m.JournalView })));
const LearnView = lazy(() => import("./components/LearnView").then(m => ({ default: m.LearnView })));

interface Spread {
  id: string;
  name: string;
  labels: (string | null)[];
  yesNo?: boolean;
}

/* the ritual for greeting a new deck — asked of the deck itself */
const INTERVIEW_LABELS = ["Who are you?", "Your strengths", "Your limits", "Your lesson", "How to work together", "Where we're headed"];

const SPREADS: Spread[] = [
  { id: "single", name: "Single card", labels: [null] },
  { id: "yesno", name: "Yes or No", labels: [null], yesNo: true },
  { id: "ppf", name: "Past · Present · Future", labels: ["Past", "Present", "Future"] },
  { id: "soa", name: "Situation · Obstacle · Advice", labels: ["Situation", "Obstacle", "Advice"] },
  { id: "mbs", name: "Mind · Body · Spirit", labels: ["Mind", "Body", "Spirit"] },
  { id: "celtic", name: "Celtic Cross", labels: ["Present", "Challenge", "Foundation", "Past", "Crown", "Near Future", "Self", "Environment", "Hopes & Fears", "Outcome"] },
  { id: "interview", name: "Deck Interview", labels: INTERVIEW_LABELS },
  { id: "year", name: "Year Ahead", labels: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] },
];

/* Lenormand is read in lines, not positions — and never reversed */
const LENORMAND_SPREADS: Spread[] = [
  { id: "l1", name: "Single card", labels: [null] },
  { id: "l3", name: "Line of three", labels: [null, null, null] },
  { id: "l5", name: "Line of five", labels: [null, null, null, null, null] },
  { id: "linterview", name: "Deck Interview", labels: INTERVIEW_LABELS },
  { id: "lgt", name: "Grand Tableau", labels: Array<string | null>(36).fill(null) },
];

/* unlocked only in the nights around a full moon */
const FULL_MOON_SPREAD: Spread = { id: "fullmoon", name: "Full Moon ✦ tonight only", labels: ["What's illuminated", "What to release", "What to keep", "What to invite"] };

const COUNT_WORDS: Record<number, string> = { 1: "a card", 3: "three cards", 4: "four cards", 5: "five cards", 6: "six cards", 10: "ten cards", 12: "twelve cards", 36: "all 36 cards" };

type DeckId = "tarot" | "lenormand";

const buzz = (ms: number) => { try { navigator.vibrate?.(ms); } catch { /* not supported */ } };

const STARS: [string, string, number][] = [["8%","12%",0],["22%","30%",1.1],["78%","10%",0.4],["90%","34%",1.6],["64%","22%",0.8],["36%","8%",2],["12%","55%",1.3],["88%","62%",0.2]];

type View = "draw" | "daily" | "gallery" | "journal" | "learn";

function initialView(): View {
  const v = new URLSearchParams(window.location.search).get("view");
  return v === "daily" || v === "gallery" || v === "journal" || v === "learn" ? v : "draw";
}

export default function CuteTarot() {
  const [view, setView] = useState<View>(initialView);
  const [deckId, setDeckId] = useState<DeckId>(() => (localStorage.getItem("pt-deck") === "lenormand" ? "lenormand" : "tarot"));
  const [spreadId, setSpreadId] = useState(() => (localStorage.getItem("pt-deck") === "lenormand" ? "l1" : "single"));
  const [stage, setStage] = useState<"idle" | "cut" | "reading">("idle");
  const [cutting, setCutting] = useState(false);
  const [draws, setDraws] = useState<Draw[]>([]);
  const [flipped, setFlipped] = useState<boolean[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [dealt, setDealt] = useState(false);
  const [question, setQuestion] = useState("");
  const [reversals, setReversals] = useState(() => localStorage.getItem("pt-reversals") !== "off");
  const [note, setNote] = useState("");
  const [savedToJournal, setSavedToJournal] = useState(false);
  const [savingImage, setSavingImage] = useState(false);
  const [sound, setSound] = useState(soundEnabled);
  const [focusMode, setFocusMode] = useState(false);

  const toggleSound = () => {
    setSound(s => {
      setSoundEnabled(!s);
      return !s;
    });
  };

  /* focus mode: while a question is being typed, gently dim everything
     that isn't part of the ritual */
  const dim = (base?: CSSProperties): CSSProperties => ({
    ...base,
    opacity: focusMode ? 0.2 : 1,
    transition: "opacity .6s ease",
  });

  const moon = moonPhase();
  const cards = deckId === "tarot" ? DECK : LENORMAND;
  const spreads = deckId === "tarot" ? (moon.isFull ? [...SPREADS, FULL_MOON_SPREAD] : SPREADS) : LENORMAND_SPREADS;
  const spread = spreads.find(s => s.id === spreadId) ?? spreads[0];

  const reset = () => {
    setStage("idle");
    setDraws([]);
    setSelected(null);
    setCutting(false);
  };

  const switchDeck = (d: DeckId) => {
    if (d === deckId) return;
    setDeckId(d);
    try { localStorage.setItem("pt-deck", d); } catch { /* session-only */ }
    setSpreadId(d === "tarot" ? "single" : "l1");
    reset();
  };

  const drawCards = useCallback((count: number, withReversals: boolean) => {
    const idx = [...cards.keys()];
    for (let i = idx.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    const picked: Draw[] = idx.slice(0, count).map(i => ({
      card: cards[i], index: i, reversed: deckId === "tarot" && withReversals && Math.random() < 0.3,
    }));
    setDraws(picked);
    setFlipped(Array(count).fill(false));
    setSelected(null);
    setDealt(false);
    setNote("");
    setSavedToJournal(false);
    setStage("cut");
    setCutting(false);
  }, [cards, deckId]);

  const beginCut = () => {
    if (cutting) return;
    buzz(15);
    playShuffle();
    setCutting(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      setCutting(false);
      setStage("reading");
      requestAnimationFrame(() => requestAnimationFrame(() => setDealt(true)));
    }, reduced ? 60 : 700);
  };

  const flip = (i: number) => {
    buzz(10);
    playFlip();
    setFlipped(f => f.map((v, j) => (j === i ? true : v)));
    setSelected(i);
  };

  const revealAll = () => {
    buzz(15);
    playShuffle();
    setFlipped(f => f.map(() => true));
  };

  const toggleReversals = () => {
    setReversals(r => {
      localStorage.setItem("pt-reversals", r ? "off" : "on");
      return !r;
    });
  };

  const trimmedQuestion = question.trim();
  const sel = selected != null && flipped[selected] ? draws[selected] : null;
  const allFlipped = draws.length > 0 && flipped.every(Boolean);

  const spreadLabel = deckId === "lenormand" ? `Lenormand · ${spread.name}` : spread.name;

  const saveToJournal = () => {
    saveEntry(draws, spreadLabel, trimmedQuestion, note.trim());
    setSavedToJournal(true);
    buzz(10);
  };

  const saveImage = async () => {
    setSavingImage(true);
    try {
      const { saveReadingImage } = await import("./shareImage");
      await saveReadingImage(draws, spread.labels, trimmedQuestion, spreadLabel);
    } catch {
      /* rendering failed — button simply re-enables */
    } finally {
      setSavingImage(false);
    }
  };

  return (
    <div className="min-h-screen w-full" style={{ background: `radial-gradient(1200px 600px at 50% -10%, ${C.nightSoft}, ${C.night})`, fontFamily: "'Quicksand', system-ui, sans-serif", color: C.cream }}>

      {/* ambient stars */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true" style={dim()}>
        {STARS.map(([l,t,d],i)=>(
          <span key={i} className="twinkle absolute text-xs" style={{ left: l, top: t, animationDelay: `${d}s`, color: C.gold }}>✦</span>
        ))}
      </div>

      <div className="relative max-w-2xl mx-auto px-4 pb-16 pt-5 sm:pt-8">
        <button onClick={toggleSound} aria-pressed={sound} aria-label="Sound effects" title="Sound effects"
          className="absolute right-4 top-4 z-10 w-9 h-9 rounded-full text-sm transition-transform active:scale-95"
          style={dim({ background: "rgba(255,255,255,0.08)", border: "1.5px solid rgba(185,167,224,0.25)" })}>
          {sound ? "🔊" : "🔇"}
        </button>
        <header className="text-center mb-4 sm:mb-6" style={dim()}>
          <div className="text-3xl sm:text-4xl mb-1" aria-hidden="true">🌙</div>
          <h1 className="text-4xl sm:text-5xl font-semibold italic" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: C.cream }}>Pocket Tarot</h1>
          <p className="mt-1 text-sm" style={{ color: C.lavender }}>the deck is cute · the wisdom is real(ish)</p>
        </header>

        {/* view tabs */}
        <div className="flex justify-center mb-4" style={dim()}>
          <div className="inline-flex rounded-full p-1" style={{ background: "rgba(255,255,255,0.08)" }} role="group" aria-label="View">
            {([{ v: "draw", lbl: "Draw ✨" }, { v: "daily", lbl: "Today 🌞" }, { v: "gallery", lbl: "Deck 🃏" }, { v: "journal", lbl: "Journal 📖" }, { v: "learn", lbl: "Learn 🎓" }] as const).map(({ v, lbl }) => (
              <button key={v} onClick={() => setView(v)}
                aria-pressed={view === v}
                className="px-2 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                style={view === v ? { background: C.lavender, color: C.night } : { color: C.lavender }}>
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {/* deck switcher — draw and gallery are deck-aware */}
        {(view === "draw" || view === "gallery") && (
          <div className="flex justify-center mb-4" style={dim()}>
            <div className="inline-flex rounded-full p-1" style={{ background: "rgba(255,255,255,0.08)" }} role="group" aria-label="Deck">
              {([{ d: "tarot", lbl: "Tarot 🌙" }, { d: "lenormand", lbl: "Lenormand 🗝️" }] as const).map(({ d, lbl }) => (
                <button key={d} onClick={() => switchDeck(d)}
                  aria-pressed={deckId === d}
                  className="px-3 sm:px-4 py-1 rounded-full text-xs font-semibold transition-colors whitespace-nowrap"
                  style={deckId === d ? { background: C.gold, color: C.night } : { color: C.lavender }}>
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        )}

        <Suspense fallback={<p className="text-center py-10 text-sm" style={{ color: C.lavender }}>Shuffling in… ✨</p>}>
          {view === "daily" && <Daily />}
          {view === "gallery" && <Gallery key={deckId} deck={deckId} />}
          {view === "journal" && <JournalView />}
          {view === "learn" && <LearnView />}
        </Suspense>
        {view === "draw" && (
          <>
            {/* spread picker + reversals toggle, one compact row */}
            <div className="flex justify-center items-center gap-2 mb-5" style={dim()}>
              <div className="relative">
                <select
                  value={spreadId}
                  onChange={e => { setSpreadId(e.target.value); reset(); }}
                  aria-label="Spread type"
                  className="appearance-none pl-4 pr-9 py-2 rounded-full text-sm font-semibold cursor-pointer"
                  style={{ background: "rgba(255,255,255,0.08)", color: C.gold, border: "1.5px solid rgba(185,167,224,0.4)" }}
                >
                  {spreads.map(s => (
                    <option key={s.id} value={s.id} style={{ color: C.night, background: C.cream }}>{s.name}</option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs" style={{ color: C.lavender }} aria-hidden="true">▾</span>
              </div>
              {deckId === "tarot" && (
                <button onClick={toggleReversals} aria-pressed={reversals} aria-label="Reversed cards" title="Allow reversed cards"
                  className="text-xs font-semibold px-3 py-2 rounded-full transition-colors"
                  style={{ color: reversals ? C.blush : "rgba(185,167,224,0.6)", background: "rgba(255,255,255,0.06)", border: "1.5px solid rgba(185,167,224,0.25)" }}>
                  ↺ {reversals ? "on" : "off"}
                </button>
              )}
            </div>

            {/* stage: idle — deck + question input */}
            {stage === "idle" && (
              <div className="flex flex-col items-center gap-4 sm:gap-6 py-1 sm:py-6">
                <p className="text-xs font-semibold tracking-widest uppercase" style={dim({ color: C.lavender })}>
                  {moon.emoji} {moon.name} tonight{moon.isFull && deckId === "tarot" ? " — a special spread awaits" : ""}
                </p>
                <div className="relative w-24 sm:w-36" style={{ aspectRatio: "2/3" }}>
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
                    onFocus={() => setFocusMode(true)}
                    onBlur={() => setFocusMode(false)}
                    maxLength={120}
                    placeholder="Hold a question in your heart…"
                    className="w-full px-4 py-2.5 rounded-full text-sm text-center"
                    style={{ background: "rgba(255,255,255,0.1)", color: C.cream, border: `1.5px solid rgba(185,167,224,0.4)` }}
                  />
                </label>
                <button onClick={() => drawCards(spread.labels.length, reversals)}
                  className="px-8 py-3 rounded-full text-base font-bold transition-transform active:scale-95"
                  style={{ background: C.gold, color: C.night, boxShadow: `0 6px 20px rgba(242,200,121,0.35)`, fontFamily: "'Quicksand', sans-serif" }}>
                  Draw {COUNT_WORDS[spread.labels.length] ?? `${spread.labels.length} cards`} ✨
                </button>
                <p className="text-xs text-center max-w-xs" style={{ color: C.lavender }}>
                  Take a breath, hold a question in mind, and tap when it feels right.
                </p>
              </div>
            )}

            {/* stage: cut — tap the deck */}
            {stage === "cut" && (
              <div className="flex flex-col items-center gap-6 py-6">
                <button onClick={beginCut} aria-label="Tap to cut the deck" className="relative w-36" style={{ aspectRatio: "2/3" }}>
                  <div className={`absolute inset-0 rounded-2xl overflow-hidden ${cutting ? "cut-bottom" : ""}`} style={{ transform: "translate(7px, 7px)", opacity: 0.85 }}><CardBack /></div>
                  <div className={`absolute inset-0 rounded-2xl overflow-hidden ${cutting ? "cut-top" : ""}`} style={{ boxShadow: "0 12px 28px rgba(0,0,0,0.4)" }}><CardBack /></div>
                </button>
                <p className="text-sm font-semibold" style={{ color: C.lavender }}>
                  {cutting ? "Shuffling fate…" : "Tap the deck to cut it ✂️"}
                </p>
              </div>
            )}

            {/* stage: reading */}
            {stage === "reading" && (
              <div className="flex flex-col items-center gap-6">
                {trimmedQuestion && (
                  <p className="text-sm italic text-center max-w-md" style={{ color: C.lavender, fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.05rem" }}>
                    “{trimmedQuestion}”
                  </p>
                )}
                {spread.id === "lgt" ? (
                  <GrandTableau draws={draws} flipped={flipped} selected={selected} dealt={dealt} onFlip={flip} onRevealAll={revealAll} />
                ) : (
                  <>
                    <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                      {draws.map((d, i) => (
                        <FlipCard key={`${d.index}-${i}`} draw={d} flipped={flipped[i]} onFlip={() => flip(i)}
                          label={spread.labels[i]} dealt={dealt} delay={i * 140} />
                      ))}
                    </div>
                    {!allFlipped && <p className="text-xs" style={{ color: C.lavender }}>Tap a card to reveal it</p>}
                  </>
                )}

                {/* yes/no verdict */}
                {spread.yesNo && allFlipped && (
                  <p className="text-2xl font-bold text-center" style={{ color: C.gold, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                    {yesNoVerdict(draws[0])}
                  </p>
                )}

                {/* meaning panel — always-mounted live region so reveals are announced
                    (the Grand Tableau renders its own house-aware panel) */}
                {spread.id !== "lgt" && <div aria-live="polite" className="w-full">
                  {sel && (
                    <div className="w-full rounded-3xl p-5 sm:p-6" style={{ background: "rgba(255,246,232,0.96)", color: C.ink, boxShadow: "0 14px 40px rgba(0,0,0,0.35)" }}>
                      <div className="flex items-baseline justify-between gap-3 flex-wrap">
                        <h2 className="text-2xl font-semibold italic" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                          {sel.card.n}{sel.reversed ? " (reversed)" : ""}
                        </h2>
                        {selected != null && spread.labels[selected] && <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#9A7BD0" }}>{spread.labels[selected]}</span>}
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {sel.card.kw.map(k => (
                          <span key={k} className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "#EDE4FF", color: "#5B4390" }}>{k}</span>
                        ))}
                      </div>
                      <p className="mt-4 leading-relaxed text-sm sm:text-base">{sel.reversed ? sel.card.rv : sel.card.up}</p>
                      {sel.card.combo && (
                        <p className="mt-2 text-xs sm:text-sm" style={{ color: "#7A6899" }}>
                          <span className="font-bold uppercase tracking-widest" style={{ fontSize: "0.65rem", color: "#9A7BD0" }}>With other cards · </span>
                          {sel.card.combo}
                        </p>
                      )}
                      <p className="mt-3 text-sm font-semibold" style={{ color: "#B0578D" }}>{sel.card.cute}</p>
                    </div>
                  )}
                </div>}

                {/* save to journal */}
                {allFlipped && (
                  <div className="w-full max-w-md flex flex-col items-center gap-2">
                    {!savedToJournal ? (
                      <>
                        <textarea
                          value={note}
                          onChange={e => setNote(e.target.value)}
                          maxLength={500}
                          rows={2}
                          placeholder="Add a note for your journal (optional)…"
                          className="w-full px-4 py-2.5 rounded-2xl text-sm"
                          style={{ background: "rgba(255,255,255,0.1)", color: C.cream, border: `1.5px solid rgba(185,167,224,0.4)`, resize: "none" }}
                        />
                        <button onClick={saveToJournal}
                          className="px-6 py-2 rounded-full text-sm font-bold transition-transform active:scale-95"
                          style={{ background: "rgba(255,255,255,0.1)", color: C.cream, border: `1.5px solid ${C.lavender}` }}>
                          Save to journal ✍️
                        </button>
                      </>
                    ) : (
                      <p className="text-sm font-semibold" style={{ color: C.gold }}>Saved to your journal 🌟</p>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap justify-center gap-3">
                  {allFlipped && (
                    <button onClick={saveImage} disabled={savingImage}
                      className="px-6 py-2.5 rounded-full text-sm font-bold transition-transform active:scale-95 disabled:opacity-50"
                      style={{ background: "rgba(255,255,255,0.1)", color: C.cream, border: `1.5px solid ${C.lavender}` }}>
                      {savingImage ? "Painting…" : "Save as image 📸"}
                    </button>
                  )}
                  <button onClick={() => drawCards(spread.labels.length, reversals)}
                    className="px-6 py-2.5 rounded-full text-sm font-bold transition-transform active:scale-95"
                    style={{ background: "rgba(255,255,255,0.1)", color: C.cream, border: `1.5px solid ${C.lavender}` }}>
                    Shuffle & redraw 🔀
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        <footer className="mt-10 text-center text-xs" style={dim({ color: "rgba(185,167,224,0.6)" })}>
          For cozy reflection, not prediction · all 78 cards, cute edition
        </footer>
      </div>
    </div>
  );
}
