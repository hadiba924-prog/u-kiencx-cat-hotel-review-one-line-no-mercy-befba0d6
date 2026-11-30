// Cat Hotel Review: One Line, No Mercy
// Writes a single original one-line cat hotel review to entry.txt.
// Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: a cat rates its human-run hotel. Five stars for the room's
// best feature, zero for the front desk — the "spa day" it booked was the
// vet, the one appointment no cat ever asked for.
const ENTRY =
  "Five stars for the heated windowsill, zero for the front desk, who booked me a 'spa day' that turned out to be the vet.";

// The checker requires 1-159 characters, a single line, UTF-8, no padding.
// Count in Unicode code points so any non-ASCII stays honest, and reject
// carriage returns too — the entry must be exactly one line.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 159) {
  throw new Error(`entry must be 1-159 characters, got ${charCount}`);
}
if (/[\r\n]/.test(ENTRY) || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be exactly one line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
