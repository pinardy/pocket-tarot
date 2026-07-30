import type { Draw } from "../deck";
import { C } from "../palette";
import { CardBack, CardFront } from "./Card";

interface FlipCardProps {
  draw: Draw;
  flipped: boolean;
  onFlip: () => void;
  label: string | null;
  dealt: boolean;
  delay: number;
}

export function FlipCard({ draw, flipped, onFlip, label, dealt, delay }: FlipCardProps) {
  return (
    <div className="flex flex-col items-center gap-2" style={{ opacity: dealt ? 1 : 0, transform: dealt ? "translateY(0)" : "translateY(24px)", transition: `opacity .45s ease ${delay}ms, transform .45s ease ${delay}ms` }}>
      {label && <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: C.lavender }}>{label}</span>}
      <button
        onClick={onFlip}
        aria-label={flipped ? draw.card.n : "Flip card"}
        className="relative w-32 sm:w-36 rounded-2xl"
        style={{ aspectRatio: "2/3", perspective: "900px", boxShadow: "0 10px 24px rgba(0,0,0,0.35)" }}
      >
        <div className="flip-inner absolute inset-0" style={{ transformStyle: "preserve-3d", WebkitTransformStyle: "preserve-3d", transition: "transform .6s cubic-bezier(.4,.1,.2,1.2)", transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}>
          <div className="absolute inset-0 rounded-2xl overflow-hidden" style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
            <CardBack />
          </div>
          <div className="absolute inset-0 rounded-2xl overflow-hidden" style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: `rotateY(180deg) ${draw.reversed ? "rotate(180deg)" : ""}` }}>
            <CardFront card={draw.card} index={draw.index} />
          </div>
        </div>
      </button>
      {flipped && draw.reversed && <span className="text-xs font-semibold" style={{ color: C.blush }}>reversed ↺</span>}
    </div>
  );
}
