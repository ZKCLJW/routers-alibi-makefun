// The Router's Alibi — a make.fun entry.
//
// This tiny program does exactly one thing: it writes a single line of text
// to entry.txt in the output directory. That line is the whole submission —
// a WiFi router, caught red-handed after dropping the connection in the
// middle of its owner's big presentation, pleading its case in its own
// voice. The router insists the dropout was not a malfunction at all: it
// saw the audience warming up for the question-and-answer session, panicked
// on its owner's behalf, and nobly sacrificed the connection to spare them.
//
// The gate for this competition is strict about shape, not content: the
// file must hold between 1 and 140 characters, on one single line, and it
// may not be blank. So before anything is written, the program measures
// the line and refuses to proceed if it would break those rules.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alibi itself, word for word. 138 characters as counted below.
const LINE =
  "I didn't drop your presentation on purpose — I saw 200 people about to ask questions, panicked, and took the fall so you wouldn't have to.";

// Hard cap imposed by the competition gate.
const LIMIT = 140;

// Check the line against every gate rule and return its length in
// characters (Unicode code points, so the em dash counts as one).
function validate(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > LIMIT) {
    throw new Error(
      `entry is ${count} characters, but the gate allows only 1..${LIMIT}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  return count;
}

function main(): void {
  const count = validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  const words = LINE.split(/\s+/).length;
  console.log(`wrote entry.txt (${count} characters, ${words} words)`);
}

main();
