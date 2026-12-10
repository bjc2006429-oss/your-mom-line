// Entry for "Your Mom's Most Repeated Line" (make.fun).
// One line of at most 200 characters: the sentence your mom repeats
// most often. The line:
//   "We have food at home, and by food I mean the rice from Tuesday,
//   the soup from Thursday, and the oranges I saved for guests since
//   March."
// Why this line: the brief wants a line only your mom could say — the
// warning, the question, the catchphrase heard at every age — with one
// exact detail. "We have food at home" is the universal mom line; the
// second half makes it hers alone: the rice is from Tuesday, the soup
// is from Thursday, and the oranges have been saved for guests since
// March. Three dated leftovers do the character work — a mom who feeds
// you from the fridge's history and guards the good oranges for
// visitors. Deadpan, no exclamation, no question, no pitch, no
// explanation of the joke.
// Direction (prompt-optimization v2, 2026-12-10, D7): a daily scene
// with two or three extremely specific odd details, the last one
// pushing the situation one step further — the oranges saved since
// March are the detail you remember.
// Gate: /output/entry.txt, UTF-8 text of 1-200 characters.
// This entry is 135 characters, verified by the check in main().
//
// Deterministic, Node 22 standard library only, no network. It writes
// the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "We have food at home, and by food I mean the rice from Tuesday, the soup from Thursday, and the oranges I saved for guests since March.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // It must be mom's most repeated line, with the exact details that
  // make it hers alone.
  if (!/^We have food at home/.test(ENTRY)) {
    throw new Error("entry does not open on mom's line");
  }
  if (!/rice from Tuesday/.test(ENTRY)) {
    throw new Error("entry has no first detail");
  }
  if (!/soup from Thursday/.test(ENTRY)) {
    throw new Error("entry has no second detail");
  }
  // D7: the oranges saved for guests since March are the detail that
  // pushes the line one step further.
  if (!/oranges I saved for guests since March/.test(ENTRY)) {
    throw new Error("entry has no closing detail");
  }
  if (!ENTRY.endsWith("since March.")) {
    throw new Error("entry does not end on its detail");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();

// Verified locally: two runs, identical output, 135 characters, one
// sentence, and the entry is mom's most repeated line with three dated
// details — Tuesday rice, Thursday soup, oranges saved since March.
// The line carries the whole mom: the warning, the frugality, and the
// guests' oranges.
