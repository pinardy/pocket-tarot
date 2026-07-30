import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Draw } from "./deck";
import { C } from "./palette";
import { CardFront } from "./components/Card";

/* Rasterize one card's SVG markup into an <img> we can draw on canvas.
   The blob URL is same-origin, so the canvas stays exportable. */
async function cardImage(draw: Draw): Promise<HTMLImageElement> {
  let svg = renderToStaticMarkup(createElement(CardFront, { card: draw.card, index: draw.index, idPrefix: "img" }));
  svg = svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="300"');
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
  try {
    return await new Promise((res, rej) => {
      const img = new Image();
      img.onload = () => res(img);
      img.onerror = () => rej(new Error("card render failed"));
      img.src = url;
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function saveReadingImage(draws: Draw[], labels: (string | null)[], question: string, spread: string): Promise<void> {
  await document.fonts.ready; // canvas text uses the page's loaded fonts
  const images = await Promise.all(draws.map(cardImage));

  const S = 2; // export at 2x for crispness
  const W = 520;
  const pad = 32;
  const serif = (px: number, weight = 600) => `italic ${weight} ${px}px 'Cormorant Garamond', Georgia, serif`;
  const sans = (px: number, weight = 500) => `${weight} ${px}px Quicksand, system-ui, sans-serif`;

  const measure = document.createElement("canvas").getContext("2d")!;
  const wrap = (text: string, font: string, maxW: number): string[] => {
    measure.font = font;
    const lines: string[] = [];
    let line = "";
    for (const w of text.split(" ")) {
      const t = line ? `${line} ${w}` : w;
      if (measure.measureText(t).width > maxW && line) { lines.push(line); line = w; }
      else line = t;
    }
    if (line) lines.push(line);
    return lines;
  };

  const qLines = question ? wrap(`“${question}”`, serif(18, 500), W - pad * 2) : [];
  const cardW = draws.length === 1 ? 170 : 130;
  const cardH = cardW * 1.5;
  const hasLabels = labels.some(Boolean);

  const blocks = draws.map((d, i) => ({
    heading: `${labels[i] ? `${labels[i]} · ` : ""}${d.card.n}${d.reversed ? " (reversed)" : ""}`,
    lines: wrap(d.reversed ? d.card.rv : d.card.up, sans(14), W - pad * 2),
    cute: d.card.cute,
  }));

  const questionH = qLines.length ? qLines.length * 24 + 12 : 0;
  const perRow = Math.min(3, draws.length);
  const rows = Math.ceil(draws.length / perRow);
  const rowLabelH = hasLabels ? 22 : 8;
  const rowH = rowLabelH + cardH + 14;
  const cardsTop = 64 + questionH;
  const cardsBottom = cardsTop + rows * rowH - 14;
  const meaningsH = blocks.reduce((h, b) => h + 68 + b.lines.length * 20, 0);
  const H = cardsBottom + 40 + meaningsH + 40;

  const canvas = document.createElement("canvas");
  canvas.width = W * S;
  canvas.height = H * S;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(S, S);

  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, C.nightSoft);
  g.addColorStop(1, C.night);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = C.gold;
  for (const [x, y] of [[40, 30], [480, 52], [58, H - 64], [462, H - 32], [250, 20]] as const) {
    ctx.beginPath();
    ctx.moveTo(x, y - 5); ctx.lineTo(x + 2, y); ctx.lineTo(x, y + 5); ctx.lineTo(x - 2, y);
    ctx.closePath();
    ctx.fill();
  }

  ctx.textAlign = "center";
  ctx.font = serif(30);
  ctx.fillStyle = C.cream;
  ctx.fillText("Pocket Tarot", W / 2, 46);

  ctx.font = serif(18, 500);
  ctx.fillStyle = C.lavender;
  qLines.forEach((l, i) => ctx.fillText(l, W / 2, 80 + i * 24));

  const gap = 22;
  draws.forEach((d, i) => {
    const row = Math.floor(i / perRow);
    const col = i % perRow;
    const inThisRow = Math.min(perRow, draws.length - row * perRow);
    const rowW = inThisRow * cardW + (inThisRow - 1) * gap;
    const x = (W - rowW) / 2 + col * (cardW + gap);
    const yTop = cardsTop + row * rowH + rowLabelH;
    if (labels[i]) {
      ctx.font = sans(11, 700);
      ctx.fillStyle = C.lavender;
      ctx.fillText(labels[i]!.toUpperCase(), x + cardW / 2, yTop - 8);
    }
    if (d.reversed) {
      ctx.save();
      ctx.translate(x + cardW / 2, yTop + cardH / 2);
      ctx.rotate(Math.PI);
      ctx.drawImage(images[i], -cardW / 2, -cardH / 2, cardW, cardH);
      ctx.restore();
    } else {
      ctx.drawImage(images[i], x, yTop, cardW, cardH);
    }
  });

  let my = cardsBottom + 40;
  for (const b of blocks) {
    ctx.font = serif(20);
    ctx.fillStyle = C.gold;
    ctx.fillText(b.heading, W / 2, my);
    my += 26;
    ctx.font = sans(14);
    ctx.fillStyle = C.cream;
    for (const l of b.lines) { ctx.fillText(l, W / 2, my); my += 20; }
    ctx.font = sans(13, 700);
    ctx.fillStyle = C.blush;
    ctx.fillText(b.cute, W / 2, my + 4);
    my += 42;
  }

  ctx.font = sans(11);
  ctx.fillStyle = "rgba(185,167,224,0.7)";
  ctx.fillText(`${spread} · pinardy.github.io/pocket-tarot`, W / 2, H - 18);

  const blob = await new Promise<Blob | null>(res => canvas.toBlob(res, "image/png"));
  if (!blob) throw new Error("could not export image");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `pocket-tarot-${new Date().toISOString().slice(0, 10)}.png`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
