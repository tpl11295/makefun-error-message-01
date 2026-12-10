import { mkdirSync, writeFileSync } from "node:fs";

// Funniest error message for real life: lost keys.
// Gate: /output/entry.txt must be UTF-8 text of 1-180 chars,
// exactly ONE sentence of at most 25 words, with a realistic error code.
// This line: 132 chars, 23 words, one sentence.
const line =
  "ERROR E_KEY_01: Keys last seen in the pocket of the jacket you are not wearing; search radius is everywhere you have already looked.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
