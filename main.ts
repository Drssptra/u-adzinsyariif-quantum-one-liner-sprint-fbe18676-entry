import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The quantum computer reports back: a dilution fridge whose thoughts collapse under observation.
const boast = "I'm a 15-millikelvin fridge running 1,000 thoughts in parallel,";
const confession =
  "and every time you check on me they collapse to the same answer: I was brilliant until you opened the door and let the room temperature in.";
const line = [boast, confession].join(" ");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
console.log(line);
