// run214 — u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
// The entry is one line of text: an excuse for being late to work. This
// program writes that line to /output/entry.txt, exactly as the sealed
// gate scorer expects (UTF-8, 1 to 159 characters, a single line).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";

// The excuse itself: a smart lock that buried the exit behind forty pages
// of new terms and conditions, delivered to the boss with a straight face.
const EXCUSE =
  "Sorry I'm late, my smart lock updated its terms and conditions overnight and I had to read all 40 pages before it would let me out.";

// The grader's output directory is expected to exist, but creating it when
// absent costs nothing and keeps the write from failing on a bare mount.
mkdirSync(OUTPUT_DIR, { recursive: true });
const target = join(OUTPUT_DIR, ENTRY_FILE);
writeFileSync(target, EXCUSE, "utf8");
console.log(`entry written to ${target} (${EXCUSE.length} chars)`);
