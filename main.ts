// your-mom-line — entry for the make.fun bounty
// "Your Mom's Most Repeated Line".
//
// The whole entry is one sentence, the one every kid has heard a
// hundred times before dinner, sharpened with three dated leftovers:
// rice from Tuesday, soup from Thursday, oranges kept for guests
// since March. The fridge does the remembering; mom does the guarding.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "We have food at home, and by food I mean the rice from Tuesday, the soup from Thursday, and the oranges I saved for guests since March.";

const MIN_LEN = 1;
const MAX_LEN = 200;

function countChars(text: string): number {
  return Array.from(text).length;
}

function checkLine(text: string): void {
  const n = countChars(text);
  if (n < MIN_LEN || n > MAX_LEN) {
    throw new Error(`line is ${n} characters, gate is ${MIN_LEN}-${MAX_LEN}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (!text.startsWith("We have food at home")) {
    throw new Error("line must open on mom's line");
  }
  if (!text.includes("rice from Tuesday")) {
    throw new Error("line is missing the Tuesday rice");
  }
  if (!text.includes("soup from Thursday")) {
    throw new Error("line is missing the Thursday soup");
  }
  if (!text.endsWith("since March.")) {
    throw new Error("line must end on the guests' oranges");
  }
}

const run = (): void => {
  checkLine(LINE);
  const n = countChars(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "entry.txt"), LINE, "utf8");
  console.log(`${LINE} (${n} chars)`);
};

run();
