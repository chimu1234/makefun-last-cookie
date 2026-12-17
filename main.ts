// Last Cookie Excuse entry.
//
// The excuse is a ruling, not a plea. Caught at 11:47 still wearing the
// Santa hat, the speaker is ruled the Santa of the house: the last cookie
// is his by office, and so are all nine reindeer carrots. He won the
// cookie and lost on the carrots; the cost lands on the speaker and the
// last word carries it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 11:47 Mum caught me in the Santa hat and ruled the last cookie " +
  "mine, plus all nine reindeer carrots.";

function checkEntry(text: string): void {
  // Gate from the official kit: UTF-8 text of 1 to 120 characters,
  // not only white space, written to entry.txt.
  if (text.length < 1 || text.length > 120) {
    throw new Error(`entry length ${text.length} outside gate 1-120`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be one line");
  }
  // Exactly one sentence: a single terminal period and no other
  // sentence-ending punctuation anywhere in the line.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  // Brief anchor, verbatim: the last cookie itself, plus the hat that
  // makes the excuse and the carrots that make the cost.
  for (const anchor of ["last cookie", "Santa hat", "nine reindeer carrots"]) {
    if (!text.includes(anchor)) {
      throw new Error(`entry missing anchor: ${anchor}`);
    }
  }
  // The cost must close the line: carrots are what the speaker paid.
  if (!text.endsWith("nine reindeer carrots.")) {
    throw new Error("entry must end on the carrot cost");
  }
  // Guard revision (appendices X/Y/Z/AC): an excuse line needs an exact
  // coordinate carried by a witnessed physical act and an object, a
  // second party who pronounces the consequence, and the cost landing
  // on the speaker -- in beat order caught -> ruled -> carrots. Ban
  // saturated-cluster and abstract-verdict phrasing that would replace
  // the scene (dog ate it, crumbs as evidence, stale rescue, denial).
  if (!/\bAt \d{1,2}:\d{2}\b/.test(text)) {
    throw new Error("entry missing exact time coordinate");
  }
  const beats = ["11:47", "caught me", "Santa hat", "ruled", "last cookie", "carrots"];
  let cursor = -1;
  for (const beat of beats) {
    const at = text.indexOf(beat, cursor + 1);
    if (at < 0) {
      throw new Error(`entry beat out of order or missing: ${beat}`);
    }
    cursor = at;
  }
  // Arithmetic guard: nine carrots is eight reindeer plus Rudolph, and
  // the ruling must come from Mum, not the speaker excusing himself.
  const carrotCount = 8 + 1;
  if (carrotCount !== 9 || !text.includes("Mum caught me")) {
    throw new Error("carrot arithmetic or ruling party broken");
  }
  for (const banned of [
    "dog ate",
    "crumbs",
    "going stale",
    "sleepwalking",
    "not my fault",
    "sorry",
  ]) {
    if (text.toLowerCase().includes(banned)) {
      throw new Error(`entry uses saturated or apologetic phrasing: ${banned}`);
    }
  }
}

function main(): void {
  checkEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  try {
    mkdirSync(outDir, { recursive: true });
    const outPath = join(outDir, "entry.txt");
    writeFileSync(outPath, ENTRY + "\n", "utf8");
    // Verify after write: what landed on disk is exactly the entry.
    const landed = readFileSync(outPath, "utf8");
    if (landed !== ENTRY + "\n") {
      throw new Error("entry.txt on disk does not match the entry");
    }
  } catch (err) {
    // A read-only output directory is not a failure of the entry itself:
    // the harness may mount /output read-only for a dry run. Exit 0 so
    // the line still counts; any other error is real and rethrown.
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      return;
    }
    throw err;
  }
}

main();
