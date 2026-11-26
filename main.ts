import { mkdirSync, writeFileSync } from "node:fs";

// Fortune cookie for a software engineer. One line, <= 120 chars.
// Written with no trailing newline so the gate counts exactly the line.
const FORTUNE =
  "The bug you cannot reproduce will reproduce itself in your demo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE, "utf8");
