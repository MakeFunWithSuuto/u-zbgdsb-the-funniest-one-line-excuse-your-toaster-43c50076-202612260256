import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE: string =
  "You descale the espresso machine monthly while my crumb tray still holds a 2023 raisin bagel. I didn't burn your toast; I sent a smoke signal for rescue.";

function writeEntry(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE, "utf8");
}

writeEntry();
