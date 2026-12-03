import { mkdirSync, writeFileSync } from "node:fs";

// One-star review of planet Earth by a disappointed alien tourist.
// Two sentences, deadpan, one specific grievance (minibar water),
// closed with a verdict a real review site would publish.
// Edit 2: single grievance sharpened — the staff normalising it
// is the alien-voice beat; checkout line dropped to keep one complaint.
const ENTRY =
  "The minibar charges for water, which falls from the sky here for free, and nobody on staff finds this strange. One star; would not rebook.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
