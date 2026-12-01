// Pets Complain: One Line, One Laugh — make.fun entry (Node 22).
// The program writes a single complaint line to /output/entry.txt.
// Gate: UTF-8 text, 1-140 chars, not only whitespace, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = resolve("/output");
const OUT = resolve(outDir, "entry.txt");
const MAX_CHARS = 140;

// Candidate complaints, written for this bounty. The picker favours a
// line in the pet's own voice, with one concrete grievance and a demand
// at the end — a complaint, not just a cute observation.
const candidates: string[] = [
  "The human left for eight hours and came back smelling of OTHER DOGS. I demand snacks and an apology.",
  "You moved my food bowl TWO INCHES to the left and expect me to just find it? I am on strike.",
  "The vacuum came back today. I have filed a formal complaint with the cat, who is also upset.",
];

function score(line: string): number {
  let points = 0;
  if (/demand|strike|complaint|apology/.test(line.toLowerCase())) points += 3;
  if (/human|food bowl|vacuum|cat|dogs/.test(line.toLowerCase())) points += 2;
  points -= Math.abs(line.length - 95) / 50;
  return points;
}

const line = candidates
  .map((text) => ({ text, points: score(text) }))
  .sort((a, b) => b.points - a.points)[0].text
  .trim();

// Self-check: one non-blank line, inside the cap, no trailing newline
// written (the gate counts every character in the file).
if (line.length < 1 || line.length > MAX_CHARS || line.includes("\n") || !/\S/.test(line)) {
  throw new Error(`entry must be 1-${MAX_CHARS} chars on one line; got ${line.length}`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, line, "utf8");
console.log(`complaint written from ${scriptDir} to ${OUT} (${line.length} chars)`);
