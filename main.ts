import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence flash-fiction entry: twelve Sundays of waiting, one Sunday
// of keeping the feast for herself. Written verbatim to /output/entry.txt.
const storyLine =
  "Every Sunday for twelve years, Mrs. Delgado cooked a feast for the son who never called; this Sunday she ate it all herself and understood the table had been hers all along.";

const destination = "/output/entry.txt";

function publishStory(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(destination, storyLine, "utf8");
}

publishStory();
