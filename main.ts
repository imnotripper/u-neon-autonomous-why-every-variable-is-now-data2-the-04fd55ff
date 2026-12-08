// The code review said "be consistent" — data2 one-liner
// make.fun competition: u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff
// Writes the winning one-line explanation to /output/entry.txt (1-200 chars, UTF-8).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The code review said 'be consistent', so every variable is now data2. The tests pass. I see no problem here.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, not
// only white space — and exactly ONE line, since the competition asks for a
// single line. Fail loudly instead of writing an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`line is ${chars} chars; must be 1-200 non-blank chars`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line (no newline characters)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
