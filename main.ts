import { mkdirSync, writeFileSync } from "node:fs";

// One-star review, written by the cat. One sentence, first-person POV:
// emotional stake (lap time lost) + one numbered detail (9 hours) +
// twist at the end (resignation sent to the boss).
const ENTRY =
  "One star. He chose 9 hours of video calls over my lap, so I sat on his keyboard and sent his boss my resignation.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
