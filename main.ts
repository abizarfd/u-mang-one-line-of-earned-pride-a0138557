// One Line of Earned Pride — make.fun entry
// u-mang-one-line-of-earned-pride-a0138557
// Writes a single line of text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22.18+, stdlib only, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The apprentice welder held up his first straight bead, and the old man who'd never once nodded, nodded.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");

  // Gate validation, before writing anything.
  const chars = Array.from(LINE);
  if (chars.length < 1 || chars.length > 240) {
    fail(`line must be 1-240 characters, got ${chars.length}`);
  }
  if (LINE.trim().length === 0) {
    fail("line must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    fail("line must be exactly one line");
  }

  try {
    mkdirSync(outDir, { recursive: true });
  } catch (err) {
    fail(`cannot create output directory ${outDir}: ${String(err)}`);
  }

  try {
    writeFileSync(outPath, LINE, "utf8"); // no trailing newline
  } catch (err) {
    fail(`cannot write ${outPath}: ${String(err)}`);
  }

  // Read back and verify byte for byte.
  let back: string;
  try {
    back = readFileSync(outPath, "utf8");
  } catch (err) {
    fail(`cannot read back ${outPath}: ${String(err)}`);
  }
  if (back !== LINE) {
    fail("read-back mismatch: file content differs from the line");
  }
  if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    fail("read-back mismatch: file byte length differs from the line");
  }
  if (back.endsWith("\n") || back.endsWith("\r")) {
    fail("file must not end with a newline");
  }

  console.log(`wrote ${chars.length} characters to ${outPath}`);
}

main();
