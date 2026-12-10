// your-mom-line: the sentence mom repeats most, made concrete.
//
// One line, three leftovers with dates on them. That is the whole joke:
// the universal answer, plus the fridge's memory doing the arguing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MOM_LINE =
  "We have food at home, and by food I mean the rice from Tuesday, the soup from Thursday, and the oranges I saved for guests since March.";

const LOW = 1;
const HIGH = 200;

function measure(s: string): number {
  return [...s].length;
}

function guard(s: string): number {
  const size = measure(s);
  if (size < LOW || size > HIGH) {
    throw new Error(`entry is ${size} chars; must be ${LOW}-${HIGH}`);
  }
  if (s.includes("\n")) {
    throw new Error("entry must be one line");
  }
  for (const marker of ["Tuesday", "Thursday", "March"]) {
    if (!s.includes(marker)) {
      throw new Error(`entry is missing ${marker}`);
    }
  }
  return size;
}

function main(): void {
  const size = guard(MOM_LINE);
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "entry.txt"), MOM_LINE, "utf8");
  console.log(`${MOM_LINE} (${size} chars)`);
}

main();
