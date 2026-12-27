import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your download has reached 99%. The final percent requires Form 7-B, filed in triplicate with the modem. The modem is on leave.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
