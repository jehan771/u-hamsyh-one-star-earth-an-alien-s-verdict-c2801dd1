import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Star Earth: An Alien's Verdict.
// The entry is a single fixed text: a one-star review of planet Earth
// filed by a disappointed alien tourist. It is written out exactly as
// composed below — no randomness, no network, no clock — so every run
// produces byte-identical output.
const ENTRY =
  "The complimentary swimming pool covers most of the planet, tastes of salt, and contains sharks. " +
  "One star; the shallow end is on another continent.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
