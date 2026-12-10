import { mkdirSync, writeFileSync } from "node:fs";

// Funniest error message for real life: lost keys.
// Gate: /output/entry.txt must be UTF-8 text of 1-180 chars,
// exactly ONE sentence of at most 25 words, with a realistic error code.
// This line: 132 chars, 23 words, one sentence.
const code = "E_KEY_01";
const problem =
  "Keys last seen in the pocket of the jacket you are not wearing";
const punchline = "search radius is everywhere you have already looked";

const line = `ERROR ${code}: ${problem}; ${punchline}.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
