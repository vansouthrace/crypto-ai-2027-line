import { mkdirSync, writeFileSync } from "node:fs";

// One bold line: a crypto + AI prediction for 2027. Concrete outcome, no safe
// consensus. The sharpest call is not another deal-size number but the legal
// moment agents stop being tools and start being owners.
const entry =
  "In 2027, a court will rule that an AI agent can legally own a crypto wallet, and within a month 10,000 agents will hold treasuries no human can freeze or seize.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
