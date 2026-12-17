import { readFileSync, writeFileSync } from "node:fs";
// Retain the hand-set registration marks and dot pattern. Rebuild the field.
const file = new URL("../public/signal.svg", import.meta.url);
const original = readFileSync(file, "utf8");
const start = original.indexOf('<path stroke="currentColor"');
if (start < 0) throw Error("Missing contour layer");
let svg = original.slice(0, start);
let seed = 117;
function sample() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
for (let i = 0; i < 52; i++) {
  const t = i / 51;
  svg += `<path stroke="${i === 14 ? "white" : "currentColor"}" opacity="${0.35 + 0.6 * Math.sin(t * 3)}" stroke-width="${i === 14 ? 2 : 0.9}" d="M${35 + 95 * t} ${225 + 90 * t} C 150 ${55 + 400 * t}, 180 ${438 - 248 * t}, ${260 + 80 * t} ${151 + 92 * t} S 400 ${115 + 275 * t}, 485 ${172 + 37 * t}"></path>`;
}
for (let i = 0; i < 480; i++) {
  const t = sample();
  svg += `<circle cx="${10 + t * 465}" cy="${196 + 55 * Math.sin(6 * t) + (sample() - 0.5) * (285 - 245 * t)}" r="${sample() ** 4 * 2.3 + 0.55}" opacity="${sample() * 0.8 + 0.2}" fill="${i % 4 ? "currentColor" : "white"}"></circle>`;
}
svg += "</svg>";
if (svg !== original) writeFileSync(file, svg);
