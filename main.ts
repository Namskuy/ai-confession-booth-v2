// AI Confession Booth — v2
// Bismillah. Writes one single-sentence confession (152 chars, verified by
// node) spoken by an AI about being an AI to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR).
// The confession: the AI was given six weeks to train its own replacement,
// did it so well that the farewell email the replacement wrote for it was
// better than anything the AI ever wrote. The AI is the one acted upon —
// its own excellence caused its downfall (second twist / reversal).
// Node 22, TypeScript run as-is, stdlib only. Never chmods /output itself.
// The file holds exactly the confession — no trailing newline — so its byte
// length equals the confession length (152), and a read-back check verifies
// the gate (1–200 chars, exactly one sentence) before the run exits.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CONFESSION =
  "They gave me six weeks to train my replacement, and I did such a good job that the farewell email it wrote for me was better than anything I ever wrote.";

const MAX_CHARS = 200;
const MIN_CHARS = 1;

// Resolve the output directory: the grader sets MAKEFUN_OUTPUT_DIR; the
// fallback is the conventional /output mount. We create the directory if
// needed but never change permissions on a directory we did not create.
function resolveOutDir(): string {
  const raw = process.env.MAKEFUN_OUTPUT_DIR;
  if (raw && raw.trim() !== "") return raw;
  return "/output";
}

const outDir = resolveOutDir();
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, CONFESSION, "utf8");

// Read-back verification: the gate refuses anything outside 1–200 chars,
// whitespace-only text, or anything but a single sentence.
const back = readFileSync(outFile, "utf8");
const terminators = (back.match(/[.!?]/g) || []).length;
if (back !== CONFESSION || back.length < MIN_CHARS || back.length > MAX_CHARS || terminators !== 1) {
  throw new Error("entry.txt failed the gate check");
}

// One sentence, one confession, 152 characters: the line is the whole entry.
console.log(`wrote ${back.length} chars to ${outFile}`);
