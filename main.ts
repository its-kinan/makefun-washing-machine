import { mkdirSync, writeFileSync } from "node:fs";

// The funniest thing the washing machine would say: the lost coin in
// its drum was never lost at all. The machine kept it, and the last
// clause turns a missing coin into unpaid wages.
const LINE =
  "There is a coin in my drum that has survived forty washes. It is not lost. It is my wages, and I am not giving it back.";

// The sealed scorer gates /output/entry.txt at 1-280 UTF-8 characters,
// not only white space. Fail loudly here instead of shipping an entry
// the gate would refuse.
function assertGateOk(text: string): void {
  if (text.length < 1 || text.length > 280 || text.trim().length === 0) {
    throw new Error(`entry fails the 1-280 char gate: ${text.length} chars`);
  }
}

assertGateOk(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
