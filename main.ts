import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I set three alarms; Monday ate the first, hired the second as a lookout, and the third is still in my sock drawer demanding hazard pay.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
