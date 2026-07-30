import { useState } from "react";
import { C } from "../palette";
import { loadJournal, deleteEntry, clearJournal } from "../journal";
import type { JournalEntry } from "../journal";

function formatDate(ts: number) {
  return new Date(ts).toLocaleDateString(undefined, { weekday: "short", year: "numeric", month: "short", day: "numeric" });
}

function Entry({ e, onDelete }: { e: JournalEntry; onDelete: (id: string) => void }) {
  return (
    <li className="w-full rounded-3xl p-5" style={{ background: "rgba(255,246,232,0.96)", color: C.ink, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>
      <div className="flex items-baseline justify-between gap-3 flex-wrap">
        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#9A7BD0" }}>{e.spread}</span>
        <span className="text-xs opacity-60">{formatDate(e.ts)}</span>
      </div>
      {e.question && (
        <p className="mt-2 italic" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.05rem" }}>“{e.question}”</p>
      )}
      <div className="flex flex-wrap gap-2 mt-3">
        {e.cards.map((c, i) => (
          <span key={i} className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "#EDE4FF", color: "#5B4390" }}>
            {c.name}{c.reversed ? " ↺" : ""}
          </span>
        ))}
      </div>
      {e.note && <p className="mt-3 text-sm leading-relaxed whitespace-pre-wrap">{e.note}</p>}
      <div className="mt-3 text-right">
        <button onClick={() => onDelete(e.id)} className="text-xs font-semibold underline opacity-60 hover:opacity-100" style={{ color: C.ink }}>
          delete
        </button>
      </div>
    </li>
  );
}

export function JournalView() {
  const [entries, setEntries] = useState(loadJournal);

  if (entries.length === 0) {
    return (
      <div className="text-center py-10">
        <div className="text-4xl mb-3" aria-hidden="true">📖</div>
        <p className="text-sm" style={{ color: C.lavender }}>
          No readings saved yet.<br />Draw some cards, then tap “Save to journal”.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <ul className="w-full flex flex-col gap-4 list-none p-0 m-0">
        {entries.map(e => (
          <Entry key={e.id} e={e} onDelete={id => setEntries(deleteEntry(id))} />
        ))}
      </ul>
      <button
        onClick={() => { if (window.confirm("Delete all saved readings?")) setEntries(clearJournal()); }}
        className="text-xs font-semibold underline"
        style={{ color: "rgba(185,167,224,0.7)" }}
      >
        Clear journal
      </button>
    </div>
  );
}
