# intent-diff-guard

Static intent and risk guard for AI-generated PRs, configs, and infrastructure patches before merge.

## What It Checks
- Privilege escalation or broader network/firewall rules.
- Hardcoded secrets, tokens, or unauthenticated endpoints.
- Unbounded resource/cost knobs in worker or CI configs.

## License
GNU GPLv3 (see `LICENSE`).
