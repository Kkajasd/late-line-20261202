// Late Line, Big Laugh — one funny excuse for being late to work.
// Deterministic: no network, no randomness, no model calls.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — I got stuck behind a funeral procession and it felt rude to overtake the hearse.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1–140 chars,
// a single line, not only whitespace. Fail loudly instead of writing
// an entry the judge would never see.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`entry is ${chars.length} chars, gate allows 1–140`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
