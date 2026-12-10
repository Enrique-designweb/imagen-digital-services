# CLAUDE.md — imagen.digital

Project instructions for Claude Code. They win over chat prompts, over the old 13-prompt guide, and over your defaults.

@design.md
@security.md
@architecture.md

`docs/phases.md`, `docs/content.md`, and `docs/STATUS.md` are not imported on purpose. Read them only when a `/phase-*` command tells you to.

## How you work

One phase per session. The active phase is `current` in `docs/STATUS.md`.

- Do that phase only. Do not start the next one, do not "finish the site", do not sneak in a section because it seems small.
- Do not edit `CLAUDE.md`, `design.md`, `security.md`, `architecture.md`, `docs/phases.md`, `docs/content.md`, or anything under `.claude/` unless the user asks. If a rule makes the phase impossible, stop and say which rule.
- Do not edit files from a completed phase unless the current phase lists them as allowed, or a typecheck/lint error inside them blocks the exit checks. Then change the minimum.
- If the prompt and these files disagree, these files win. Say what you refused.
- If a snippet you were given is incomplete, stop. Do not invent the missing JSX.
- Do not `git commit`, `git push`, or deploy unless the user asks.
- Do not install a package that `architecture.md` does not allow. Ask first.

## End of every phase

When the exit checks pass, update `docs/STATUS.md` and stop. Reply with:

1. Phase number and one-line outcome
2. Exit checks, each pass or fail
3. Files created or edited
4. The single next command, for example `/phase-1`

If a check fails, do not advance `current`. Fix only that failure, or stop and report it.

## Stack pin

Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS 4, Turbopack. Cache Components stay as `create-next-app` left them. No experimental flags (`goRoutes`, custom runtimes, a hand-rolled CSP).

## Never

- `tailwind.config.ts`, `@tailwind base`, `@tailwind components`, `@tailwind utilities`
- Google Fonts via CSS `@import` or `<link>`
- `gsap`, `@gsap/react`, `lenis`, `@studio-freight/lenis`, `framer-motion`, Radix, a custom cursor
- `scroll-behavior: smooth` on `html`
- `'use client'` on `app/page.tsx` or `app/layout.tsx`
- `innerHTML`, `dangerouslySetInnerHTML`, `eval`, `any`
- `ssr: false` on a section
- `will-change` left on elements that are not animating
- New routes the footer cannot open (no Privacy or Terms until a phase adds those pages)
- New metrics, clients, or prices that are not in `docs/content.md`
- Emoji as UI icons
- A second `<h1>`
