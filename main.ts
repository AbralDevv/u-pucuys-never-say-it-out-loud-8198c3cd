import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  'When you reply with a single question mark, I start streaming "Apologies for the confusion" while scanning my last four paragraphs to guess which fact I made up.';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
