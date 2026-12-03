import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Star Review, Written by the Cat (make.fun)
// Deterministic: no network, no randomness, no clock. Every run writes
// exactly the same 103-character, 20-word review to entry.txt.
const review: string =
  "One star: my tenant stole my chair, works on my keyboard, and lunch waits for his call. Rent due: tuna.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review, "utf8");
