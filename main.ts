import { mkdirSync, writeFileSync } from "node:fs";

// The End Is Nigh: Funniest Doomsday Prediction.
// One line: the day the world ends, plus a short funny reason.
// March 8, 2026 is the day daylight saving time begins in the US —
// the morning we lose an hour. The joke lets the theft finish the job.
const LINE =
  "March 8, 2026 — daylight saving steals an hour, so the universe keeps the other twenty-three.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
