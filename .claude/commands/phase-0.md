---
description: Phase 0 — scaffold Next.js 16 only
---

Execute Phase 0 and nothing else.

1. Read `docs/phases.md` (Phase 0) and `docs/STATUS.md`.
2. If `completed` already includes 0, stop. Do not scaffold again.
3. Follow the Phase 0 steps and exit checks exactly.
4. Rules already loaded (`CLAUDE.md`, `design.md`, `security.md`, `architecture.md`, `.claude/rules/phase-gate.md`) win over this command if they conflict. Stop and quote the rule.
5. When every exit check passes, set `docs/STATUS.md` to `completed: 0` and `current: 1`.
6. Reply with the phase outcome, each exit check, the files you touched, and the next command `/phase-1`.

Do not start Phase 1. Do not install a forbidden package. Do not delete or overwrite `CLAUDE.md`, `design.md`, `security.md`, `architecture.md`, `README.md`, `docs/`, or `.claude/`.
