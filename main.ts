// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "One spoonful of sizzling garlic-chili crisp makes every strand glisten red and crackle faintly, steam curling up like a night-market counter's best bowl.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  try {
    writeFileSync("/output/entry.txt", line + "\n", "utf8");
  } catch {}
}
console.log(line);
