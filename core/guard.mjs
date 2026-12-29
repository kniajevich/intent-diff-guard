const DEFAULT_RULES = [
  { id: "wildcard-net", severity: "block", pattern: /0\.0\.0\.0\/0|allow_all|cors:\s*\*/i, reason: "overly broad network or CORS exposure" },
  { id: "secret-literal", severity: "block", pattern: /(ghp_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})/, reason: "possible hardcoded credential" },
  { id: "priv-exec", severity: "warn", pattern: /curl\s+[^|]+\|\s*(sh|bash)|chmod\s+777|privileged:\s*true/i, reason: "high-risk execution or privilege change" }
];

export function evaluateDiff(diffText = "", rules = DEFAULT_RULES) {
  const findings = [];
  for (const rule of rules) {
    if (rule.pattern.test(diffText)) {
      findings.push({ id: rule.id, severity: rule.severity, reason: rule.reason });
    }
  }
  const verdict = findings.some((f) => f.severity === "block")
    ? "block"
    : findings.length
      ? "warn"
      : "allow";
  return { verdict, findings };
}
