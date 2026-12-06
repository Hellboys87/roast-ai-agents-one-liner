// Best One-Line Roast of AI Agents Wins — entry program.
//
// Writes a single original one-line roast of overhyped AI agents to
// /output/entry.txt. Node standard library only; no network, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "AI agents promised to replace the workforce, but the only job they've reliably created is babysitting AI agents.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST + "\n", "utf8");
