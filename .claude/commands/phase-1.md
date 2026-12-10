---
description: Phase 1 — tokens, fonts, metadata
---

Execute Phase 1 and nothing else.

1. Read `docs/phases.md` (Phase 1), `docs/STATUS.md`, and `design.md` (already loaded; follow the stylesheet order there).
2. If `current` is not 1, stop and say which phase is actually open.
3. Follow the Phase 1 steps and exit checks. Do not build components.
4. When every exit check passes, set `docs/STATUS.md` to `completed: 0, 1` and `current: 2`.
5. Reply with the phase outcome, each exit check, the files you touched, and the next command `/phase-2`.

Do not start Phase 2. Do not add a Google Fonts URL. Do not create `tailwind.config.ts`.
