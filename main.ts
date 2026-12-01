// Sincerely Not Sorry: A Housecat's One-Line Apology
// One deadpan sentence from a housecat that knocked a full cup of coffee
// onto a keyboard — an apology in form only, with zero genuine remorse:
// the cat frames the spill as a favour, because the cup was in the way
// of the sunbeam. Tone: unbothered, a little smug, entirely unrepentant.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I apologise for the coffee on your keyboard, but the cup was blocking my sunbeam — so really, I did us both a favour.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // The gate requires 1-200 characters of non-whitespace UTF-8 text.
  const trimmed = LINE.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${trimmed.length}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // One sentence only: no sentence-ending mark may appear before the
  // final character, so the apology stays a single deadpan sentence.
  const body = trimmed.slice(0, -1);
  if (/[.!?]/.test(body)) {
    throw new Error("entry must be a single sentence");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), trimmed + "\n", "utf8");
  console.log(`wrote ${trimmed.length} characters to entry.txt`);
}

main();
