// last-100-20261207 — "What You'd Do With Your Last $100"
// Entry for make.fun competition
// u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574
//
// Writes the single-line answer to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output) and prints it to stdout. Deterministic: two runs
// produce byte-identical output. The line is a concrete, specific plan
// for the last $100 — every dollar accounted for, with the reason why.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'd spend $42 on a second-hand rice cooker, $28 on rice, beans and oil for a month, $20 on a bus pass to job interviews, and the last $10 on a notebook to plan my way out — because a full stomach and a way to show up beats one big gamble.";

// Competition rule: at most 280 characters, exactly one line.
if (LINE.length > 280) {
  throw new Error(`entry line is ${LINE.length} chars, over the 280 limit`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
