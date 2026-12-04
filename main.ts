// Entry for make.fun's "One Line on Next Week: Bitcoin and AI Agents" bounty.
// The prediction itself lives in entry.txt; this program validates it
// against the bounty brief (one sentence, at most 200 characters) and
// copies it to /output/entry.txt, where the judge reads it. The gate on
// the server side allows 1-280 characters; the brief caps the line at
// 200, so this program enforces the tighter 200-character limit.
//
// The line: Bitcoin jumps 30% next week because every AI agent copies an
// ojek driver's dip-buying strategy, funded with spare change from his
// gorengan stall. The premise pairs two specifics nobody else is likely
// to pair — an Indonesian motorcycle-taxi driver and a fried-snack stall
// as the source of the world's best trading strategy — instead of the
// generic "BTC to $200k" or "AI agents take over the world" lines. Bold
// (a precise 30% jump), funny (the smartest trader alive sells gorengan),
// and it stays interesting even if it turns out wrong.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 200) {
  throw new Error(`entry must be at most 200 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
