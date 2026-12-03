import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, one unpopular truth: meetings as shared blame.
// Plain words, no padding — short enough to repeat from memory.
const sentence =
  "People secretly love meetings because a room full of witnesses means nobody has to own the decision.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence, "utf8");
