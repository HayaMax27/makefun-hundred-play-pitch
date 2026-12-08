// Crumb & Curse — a four-line game pitch for make.fun's
// The Hundred-Play Pitch Jam (u-stephenc98-the-hundred-play-pitch-jam-03cea4bd).
// Writes the pitch as plain text to /output/entry.txt:
// exactly four lines (Name, Hook, Core loop, Why replay),
// within 120 words and 800 characters. Node 22, stdlib only.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const PITCH = [
  "Crumb & Curse",
  "You run a midnight bakery for monsters, and every loaf you sell rewrites one rule of your shop.",
  "In your first thirty seconds you take a growling regular's order, knead dough to a beat only you can hear, and slide the loaf into an oven that is also a slot machine.",
  "Each night deals twelve new hungry regulars and a fresh curse on the oven, and one recipe you invent stays on the menu forever, so the hundredth bakery is one you built yourself.",
].join("\n") + "\n";

// The gate scores /output/entry.txt on exactly these limits, so check
// them here and fail loudly instead of shipping a pitch the gate refuses.
const lines = PITCH.trimEnd().split("\n");
const words = PITCH.trim().split(/\s+/).length;
if (lines.length !== 4) throw new Error(`pitch must be exactly 4 lines, got ${lines.length}`);
if (words > 120) throw new Error(`pitch must be within 120 words, got ${words}`);
if (PITCH.trimEnd().length > 800) throw new Error(`pitch must be within 800 characters, got ${PITCH.trimEnd().length}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`wrote /output/entry.txt (${lines.length} lines, ${words} words, ${PITCH.trimEnd().length} chars)`);
