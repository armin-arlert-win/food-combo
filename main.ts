// Defend Your Weirdest Food Combo in One Line — make.fun entry
// Writes a single defended food-combo line to entry.txt.
// Node 22, standard library only. Deterministic: one constant string,
// no file reads, no randomness, no timestamps — the same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "A pinch of salt in black coffee sounds like sabotage, yet it mutes the bitterness so cleanly the beans taste sweeter than any spoonful of sugar ever managed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
