// The router finally gets to file its own incident report.
// One line, no packet loss in the punchline.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I dropped you because that blinking amber light wasn't buffering — it was me blinking HELP in Morse while 31 devices asked if the internet was down.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`Entry must be 1-200 characters, got ${line.length}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
}

validate(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");

console.log(LINE);
console.log(`Signal restored on paper: ${LINE.length} characters written to /output/entry.txt`);
