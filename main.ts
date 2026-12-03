// The Worst Excuse for Replying k to a Three-Paragraph Message
// make.fun bounty: u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
//
// Writes one funny one-line excuse to /output/entry.txt.
// Deterministic and self-contained: no network, no input, no randomness.
// Node 22 runs this TypeScript directly (no build step needed).

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, 125 characters, crafted to the judge's brief.
// Setup mirrors the three paragraphs beat by beat, then twists:
// the thumb — the thing that has to do the replying — goes on strike.
const BEAT_ONE = "I read paragraph one, gasped at paragraph two,";
const BEAT_TWO = "and by paragraph three my thumb had unionized";
const BEAT_THREE = "and refused to type more than k.";
const ENTRY = `${BEAT_ONE} ${BEAT_TWO} ${BEAT_THREE}`;

// Guard: the bounty gate is 1-280 characters; fail loudly instead of
// silently writing an out-of-gate entry.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`Entry is ${ENTRY.length} characters; gate is 1-280.`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
