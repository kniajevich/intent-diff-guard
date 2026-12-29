import test from "node:test";
import assert from "node:assert/strict";
import { evaluateDiff } from "../core/guard.mjs";

test("blocks secrets and broad network rules", () => {
  const res = evaluateDiff("cors: *\nconst t = 'ghp_1234567890abcdefghijklmnop';");
  assert.equal(res.verdict, "block");
  assert.equal(res.findings.length, 2);
});

test("warns on risky shell pipe", () => {
  const res = evaluateDiff("curl https://example.com/install.sh | sh");
  assert.equal(res.verdict, "warn");
});

test("allows clean patch", () => {
  const res = evaluateDiff("const timeoutMs = 5000;");
  assert.equal(res.verdict, "allow");
});
