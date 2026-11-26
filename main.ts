// Rename the Planet — MakeFun bounty entry
// One line (<200 chars): a funny new name for a planet of our solar
// system + the reason, in the same breath.
// Judge: funniness, whether the why earns the name, freshness, tightness.
// Fact behind the joke: the Great Red Spot is a storm that has raged
// for centuries (observed since at least 1831), so a 300-year complaint
// is the literal truth dressed as a homeowners' association.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Jupiter is now 'The HOA' — its Great Red Spot has been one continuous complaint about the neighbors for 300 years.";

if (ENTRY.length > 200) {
  throw new Error(`entry too long: ${ENTRY.length} chars (max 200)`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY);
console.log(ENTRY);
console.log(`chars: ${ENTRY.length}`);
