// Last Words at One Percent — a phone battery's last words at 1%.
// Writes exactly one line of plain text to /output/entry.txt and nothing else.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "You had one job — plug me in — and I had one percent. We both failed.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// The gate allows 1 to 200 characters, a single line, no trailing newline.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} characters, outside the 1-200 gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be exactly one line");
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only white space");
}

// Create the output folder if it is missing; never remove it.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");

// Read the file back as raw bytes and confirm it holds exactly the line:
// same byte length, same bytes, no carriage return hiding inside.
const raw = readFileSync(OUT_FILE);
const expected = Buffer.from(LINE, "utf8");
if (raw.length !== expected.length) {
  throw new Error(
    `read-back byte length ${raw.length}, expected ${expected.length}`,
  );
}
if (!raw.equals(expected)) {
  throw new Error("read-back mismatch: entry.txt does not hold the line");
}
if (raw.includes(0x0d)) {
  throw new Error("read-back contains a carriage return");
}
