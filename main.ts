const fs = require("node:fs");
const path = require("node:path");

const inputDir = "/input";
const outputDir = "/output";
const LF = Buffer.from([0x0a]);

// Work on raw bytes: split on LF (0x0a) only, so CR, NUL, BOM bytes and
// multi-byte UTF-8 sequences inside a line round-trip exactly, and no
// whole-file string conversion is needed.
function reverseLines(data) {
  if (data.length === 0) return Buffer.alloc(0);
  const lines = [];
  let start = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 0x0a) {
      lines.push(data.subarray(start, i));
      start = i + 1;
    }
  }
  if (start < data.length) lines.push(data.subarray(start));
  lines.reverse();
  const parts = [];
  for (const line of lines) parts.push(line, LF);
  return Buffer.concat(parts);
}

// Process every .in file in sorted order, so the result does not depend
// on directory listing order when more than one input is present.
fs.mkdirSync(outputDir, { recursive: true });
const names = fs.readdirSync(inputDir).filter((entry) => entry.endsWith(".in")).sort();
for (const name of names) {
  const data = fs.readFileSync(path.join(inputDir, name));
  fs.writeFileSync(path.join(outputDir, name.slice(0, -3) + ".out"), reverseLines(data));
}
