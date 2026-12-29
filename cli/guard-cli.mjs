import fs from "node:fs";
import { evaluateDiff } from "../core/guard.mjs";

const targetPath = process.argv[2];
const strict = process.argv.includes("--strict");

if (!targetPath || !fs.existsSync(targetPath)) {
  console.error("usage: node cli/guard-cli.mjs <patch-or-diff-file> [--strict]");
  process.exit(2);
}

const content = fs.readFileSync(targetPath, "utf8");
const result = evaluateDiff(content);
process.stdout.write(JSON.stringify(result, null, 2) + "\n");

if (result.verdict === "block") process.exit(1);
if (strict && result.verdict === "warn") process.exit(1);
process.exit(0);
