// The built-screens review board: node scripts/stage3-tmp/board.mjs (after npm run test:e2e)
import sharp from "/Users/harikiran.v01/GitHub/EnglishEasy/node_modules/sharp/dist/index.cjs";
const S = "/Users/harikiran.v01/GitHub/EnglishEasy/test-results/screenshots/";
const OUT = "/Users/harikiran.v01/GitHub/EnglishEasy/scripts/stage3-tmp/design/5-built-screens.png";
const shots = [
  ["stage3-story-1-listen.png", "Story ① heard first", "Teller, part n of 6; Slow and Pause in the bar"],
  ["stage3-story-2-by-ear.png", "Story ② question 1 by ear", "Telugu mode: the question follows Learn in"],
  ["stage3-story-3-read.png", "Story ③ then read", "Paragraphs, Listen per part, అ for the meaning"],
  ["stage3-passage-1-read.png", "Passage ① read first", "The letter drawn as paper; Listen reads it all"],
  ["stage3-passage-2-question.png", "Passage ② questions", "Letter folded above; reason after Check"],
  ["stage3-accents.png", "Accents (Week 78)", "American / Indian / British labels and voices"],
];
const W = 390, H = 690, GAP = 28, TOP = 120;
const tiles = await Promise.all(shots.map(([f]) => sharp(S + f).resize({ width: W, height: H, fit: "cover", position: "top" }).png().toBuffer()));
const card = await sharp(S + "stage3-english-card.png").resize({ width: W }).png().toBuffer();
const cardH = (await sharp(card).metadata()).height;
const cols = 4, rows = 2;
const width = GAP + cols * (W + GAP), height = TOP + rows * (H + 90 + GAP) + 40;
const esc = (s) => s.replace(/&/g, "&amp;");
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#e9e4dc"/><text x="${GAP}" y="50" font-size="30" font-weight="800" font-family="-apple-system, sans-serif" fill="#1c1917">Stage 3 screens, built (screenshots from the real app, phone)</text><text x="${GAP}" y="84" font-size="17" font-family="-apple-system, sans-serif" fill="#57534e">Sample content in test/fixtures/stage3.ts; the English card is shown in the /dev/ui gallery because no Stage 3 lesson is released yet.</text>`;
const all = [...shots.map((s, i) => [s, tiles[i], H]), [["", "English card (Home, once)", "Telugu mode; Try English switches at once"], card, cardH]];
const comps = [];
all.forEach(([[, title, sub], buf, h], i) => {
  const x = GAP + (i % cols) * (W + GAP), y = TOP + Math.floor(i / cols) * (H + 90 + GAP);
  svg += `<text x="${x}" y="${y + 24}" font-size="19" font-weight="700" font-family="-apple-system, sans-serif" fill="#0b4f49">${esc(title)}</text><text x="${x}" y="${y + 48}" font-size="14" font-family="-apple-system, sans-serif" fill="#57534e">${esc(sub)}</text><rect x="${x - 2}" y="${y + 62}" width="${W + 4}" height="${h + 4}" rx="18" fill="#1c1917"/>`;
  comps.push({ input: buf, left: x, top: y + 64 });
});
await sharp(Buffer.from(svg + "</svg>")).composite(comps).png().toFile(OUT);
console.log("ok");
