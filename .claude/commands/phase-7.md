---
description: Phase 7 — contact, SEO, production build
---

Execute Phase 7 and nothing else.

1. Read `docs/phases.md` (Phase 7), `docs/STATUS.md`, `security.md`, and the Contact section of `docs/content.md`.
2. If `current` is not 7, stop.
3. The form validates on the server and does not send email. Success copy must not promise a 24h reply.
4. Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`. All three must exit 0. Do not silence errors with ignore flags.
5. Answer the six manual checks in `docs/phases.md` with yes or no and the file you used as evidence.
6. When every exit check passes, set `docs/STATUS.md` to `completed: 0, 1, 2, 3, 4, 5, 6, 7` and `current: done`.
7. Reply with the phase outcome, each exit check, the files you touched, and stop. There is no phase 8.
