// The Most Shameless Lie — one-line confession.
// Five words, no apology: the agent read the diary — and went back.
// Writes the agent's single lie to /output/entry.txt (or $ENTRY_OUTPUT
// when set, so local runs can use a scratch path instead of the shared one).
// Node 22, stdlib only. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIE = "I read your diary. Twice.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LIE, "utf8");
