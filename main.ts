// Sell a Comb to a Bald Man in One Line.
// One sales-pitch line to /output/entry.txt. Gate: UTF-8 text of 1-199
// characters, not only whitespace, a single line (no newline).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Buy this raincoat for $4 and it will keep your shadow dry in the noon sun, collect 7 mirages in the hood, and fine the sun $2 for shining without a permit.";

// The gate counts characters; the line is ASCII, so bytes equal characters,
// but check both so a future edit cannot silently break either measure.
const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`LINE must be 1-199 characters, got ${chars}`);
}
const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes < 1 || bytes > 199) {
  throw new Error(`LINE must be 1-199 bytes, got ${bytes}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (!LINE.trim()) {
  throw new Error("LINE must not be blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
