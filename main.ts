// The Alarm Clock's Funniest Excuse — one line, spoken by the clock itself.
// Written fresh in this session for make.fun's bounty of the same name.
// The joke: the clock did its job seven times, but the owner answered it
// in their dreams and told it to shut up — so the clock, exasperated and
// a little wounded, reports the failure as the owner's doing, not its own.
// Setup ("I rang seven times") proves diligence, the twist ("answered in
// your dreams") is absurd, and the punch ("told me to shut up") lands in
// the last words, in the clock's own voice.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "I rang seven times \u2014 you answered in your dreams and told me to shut up.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, line);
