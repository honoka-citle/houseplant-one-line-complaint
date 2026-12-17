import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  'Houseplant: \'You water me on a schedule called "whenever guilt strikes" and then act surprised I\'m dramatic. I am a fern, not a cactus.\'';

const OUTPUT_FILE = "entry.txt";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), text + "\n", "utf8");
