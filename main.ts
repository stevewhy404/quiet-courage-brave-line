import { mkdirSync, writeFileSync } from "node:fs";

// One line of dialogue (max 140 chars) — quiet courage: a character who
// stays with an injured person while everyone else leaves. No shouting,
// no speech, no explanation — the danger is implied, the calm is the
// courage. Real speech, specific situation, punchline last. Revised:
// "Go on ahead" replaces "You go first" — more natural spoken urgency,
// so the calm of the second sentence lands harder against it.
const LINE =
  "Go on ahead. I'll stay with him until the ambulance comes.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry length ${LINE.length} outside gate 1-140`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
