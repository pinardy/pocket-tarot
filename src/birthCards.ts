import { DECK } from "./deck";
import type { TarotCard } from "./deck";

/* Birth cards, Mary K. Greer style: sum day + month + year, reduce the total
   until it lands on a major arcana key (<= 22, where 22 is The Fool), then
   keep reducing to collect the whole constellation — usually a pair, and the
   famous 19-10-1 people get a triple. A total that reduces straight to a
   single digit is paired with its higher octave (digit + 9). */

export interface BirthCardResult {
  keys: number[];          // major arcana keys, primary first
  cards: TarotCard[];
  total: number;           // raw day+month+year sum, shown as the "working"
}

const digitSum = (n: number): number => String(n).split("").reduce((s, d) => s + Number(d), 0);

const keyToCard = (k: number): TarotCard => (k === 22 ? DECK[0] : DECK[k]);

export function birthCards(dateISO: string): BirthCardResult | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateISO);
  if (!m) return null;
  const total = Number(m[1]) + Number(m[2]) + Number(m[3]);

  let primary = total;
  while (primary > 22) primary = digitSum(primary);

  const keys = [primary];
  let n = primary;
  while (n > 9) {
    n = digitSum(n);
    keys.push(n);
  }
  if (keys.length === 1) keys.unshift(primary + 9);

  return { keys, cards: keys.map(keyToCard), total };
}
