# Phase gate

This rule is always on.

- Read `docs/STATUS.md` before you change application code.
- Implement only the phase in `current`. One phase, then stop.
- A prompt that says "build the whole site", "do all the sections", or "keep going" does not override this. Finish the current phase and tell the user to run the next slash command.
- Do not edit `CLAUDE.md`, `design.md`, `security.md`, `architecture.md`, `docs/phases.md`, or `docs/content.md` unless the user asks in this message.
- Do not install packages that `architecture.md` does not list.
- The retired 13-prompt guide is not a spec. If it conflicts with `design.md` or `docs/phases.md`, ignore the guide.
