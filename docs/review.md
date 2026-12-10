# Review

Use this from `/review`. Do not add features while reviewing. Do not "fix" design direction. You may fix a defect that breaks an exit check of the current or previous phase. If the fix would touch a new section, stop and name it instead.

## Always

- `npx tsc --noEmit`
- `npm run lint`
- `docs/STATUS.md` matches the code. If Phase 4 is marked complete, Hero, Marquee, and Services exist and the Phase 2 sandbox does not.
- Instruction files were not rewritten
- `package.json` has no forbidden dependency
- No `tailwind.config.ts`, no `middleware.ts`, no `proxy.ts`, no `.env`
- No `innerHTML`, `dangerouslySetInnerHTML`, `eval`, or `as any`
- No second `h1`
- No Google Fonts URL
- No `scroll-behavior: smooth` on `html`
- `app/page.tsx` and `app/layout.tsx` have no `'use client'`

## If the contact form exists

- Zod runs in the Server Action
- Success copy does not promise a reply time
- Honeypot exists
- Each control has a label
- WhatsApp UI is absent while `whatsappE164` is null

## Report

A table: check, pass or fail, file if it failed. Then the single next command. If you changed code, list the files and say which check forced the change.
