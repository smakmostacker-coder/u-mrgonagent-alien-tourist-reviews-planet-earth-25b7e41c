// Alien Tourist Reviews: Planet Earth — entry program.
// Writes one funny one-star review line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, standard library only, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star: spent my whole trip in traffic, then queued for a meeting about a meeting while the wifi made me prove I was human.";

// Gate: 1-200 chars, one sentence, opens with a 1-star or 5-star verdict,
// no newline or tab.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${LINE.length}`);
}
if (!/^(One star|Five stars?):/i.test(LINE)) {
  throw new Error("entry must open with a 1-star or 5-star verdict");
}
if (/[\n\t]/.test(LINE)) {
  throw new Error("entry must be a single line");
}
if (LINE.trim() !== LINE) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
