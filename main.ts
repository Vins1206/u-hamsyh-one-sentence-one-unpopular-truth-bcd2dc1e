// One Sentence, One Unpopular Truth — make.fun entry for @vins12.
// Node 22, pure stdlib, no dependencies, no network, deterministic.
// Writes exactly one sentence (116 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const TRUTH =
  "Most friendships don't end in a fight, they end when one person stops texting first and the other quietly lets them.";

// Gate the entry the same way the scorer does: one sentence, 1-200
// characters, not only whitespace, and no trailing newline in the file.
if (TRUTH.length < 1 || TRUTH.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${TRUTH.length}`);
}
if (TRUTH.trim() !== TRUTH || TRUTH.includes("\n")) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TRUTH, "utf8");
