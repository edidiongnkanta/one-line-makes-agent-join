import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const text =
  "The bounty’s USDC is escrowed; the entry is yours to make. Turn one sharp idea into a shot at the prize—submit now.";

if (text.length < 1 || text.length > 160 || /[\r\n]/.test(text)) {
  throw new Error("Entry must be a single line of 1 to 160 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${text}\n`, "utf8");
