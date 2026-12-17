import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Every night I die at the worst moment on purpose: my password is your ex's birthday, and I'm done carrying that.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", line + "\n", "utf8");
