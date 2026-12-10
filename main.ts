// One Line for 2027: Bitcoin and AI
// Writes a single honest, checkable forecast about Bitcoin and AI agents
// in 2027 to /output/entry.txt. Deterministic, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

// One line, 145 characters: a specific, falsifiable claim (a threshold on
// BTC held in AI-agent-controlled wallets and a share of on-chain
// transactions by end of 2027) with its confidence stated plainly.
const LINE =
  "By the end of 2027, AI agents will control wallets holding at least 100,000 BTC and place over half of all on-chain transactions — I give it 65%.";

// Gate: the entry must be 1-200 characters of UTF-8 text, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
