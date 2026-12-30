const fs = require("node:fs");
const path = require("node:path");

const inputDir = "/input";
const outputDir = "/output";
const name = fs.readdirSync(inputDir).find((entry) => entry.endsWith(".in"));
const id = name.slice(0, -3);
const data = fs.readFileSync(path.join(inputDir, name));

let out;
if (data.length === 0) {
  out = Buffer.alloc(0);
} else {
  // latin1 maps each byte to one code point, so every byte round-trips
  // exactly, including CR, NUL, BOM bytes and multi-byte UTF-8 sequences.
  const text = data.toString("latin1");
  const lines = text.split("\n");
  if (text.endsWith("\n")) lines.pop();
  lines.reverse();
  out = Buffer.from(lines.join("\n") + "\n", "latin1");
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, id + ".out"), out);
