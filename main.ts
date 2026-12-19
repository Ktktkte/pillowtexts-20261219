// Your Pillow Texts You at Midnight — make.fun entry.
// Writes one line (1-140 chars, ending with a period) to entry.txt
// in $MAKEFUN_OUTPUT_DIR, falling back to /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
void here;

const line: string =
  "I've filed for a transfer to the guest room. Getting punched flat and cried into nightly is, legally, a hostile workplace.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
