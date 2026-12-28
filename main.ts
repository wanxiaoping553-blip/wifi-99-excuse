import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't oversleep. Monday ate my alarm and left a ransom note: 'See you at the standup.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
