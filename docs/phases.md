# Phases

Run these with the matching slash command. One phase, then stop. The old 13-prompt guide is retired: do not follow it, do not recreate files it named (`LenisProvider`, `CursorProvider`, `useMagneticEffect`, `useTextScramble`).

Before writing code, read `docs/STATUS.md`. If `current` is not this phase, stop.

A phase is done only when every exit check passes. Then update `docs/STATUS.md`.

## Phase 0 — Scaffold

Command: `/phase-0`

The repo already contains these instructions. `create-next-app` refuses a non-empty directory, so scaffold beside them and move the app in. Do not delete or overwrite `CLAUDE.md`, `design.md`, `security.md`, `architecture.md`, `README.md`, `docs/`, or `.claude/`.

1. Create an empty directory `_scaffold` next to these files.
2. Inside `_scaffold` run:

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*" --turbopack --use-npm --yes
```

3. Move the scaffold output to the repo root. If a file already exists at the root (`README.md`, `.gitignore`), keep the instruction-pack version and merge the useful scaffold lines into it. In `.gitignore`, ensure these lines exist after the merge:

```gitignore
CLAUDE.local.md
.env
.env*.local
```

4. Delete `_scaffold` only after the move. Never `rm -rf` the repo root.
5. From the repo root:

```bash
npm install motion clsx tailwind-merge lucide-react react-hook-form @hookform/resolvers zod
```

6. Confirm `package.json` has `next` 16.x, `react` 19.x, `tailwindcss` 4.x. Confirm it does not have `gsap`, `lenis`, `@studio-freight/lenis`, `framer-motion`, or `@radix-ui/*`.
7. There must be no `tailwind.config.ts` and no `src/` directory. Leave `postcss.config.mjs` as the scaffold wrote it.
8. Replace `app/page.tsx` with a Server Component (no `'use client'`) that renders `<main className="min-h-screen bg-bg text-text" />`. If `bg-bg` is not generated yet, Phase 1 fixes the stylesheet; until then use `className="min-h-screen bg-[#060609] text-[#f1f5f9]"`.
9. Strip the default Next marketing JSX, default SVGs, and default CSS from `app/globals.css` and `app/layout.tsx` only as far as needed so the page is an empty dark shell. Keep the root `<html>` and `<body>` valid. Do not add fonts yet (Phase 1). Do not add sections.
10. Create `lib/utils.ts` with `cn` using `clsx` and `tailwind-merge`. Create empty directories `components/ui`, `components/layout`, `components/sections`, `lib/actions`, `public/work` using `.gitkeep` where Git would otherwise drop them.
11. Do not add `middleware.ts`, `proxy.ts`, or a `.env` file. Do not turn off TypeScript or ESLint during builds.

Exit checks:

- `npx tsc --noEmit` exits 0
- `npm run lint` exits 0
- `package.json` matches the versions and the forbidden-package rule
- Instruction files are still present and unchanged
- `app/page.tsx` has no `'use client'`

## Phase 1 — Design system

Command: `/phase-1`

Allowed files: `app/globals.css`, `app/layout.tsx`, `app/page.tsx` (class names only).

1. Replace `app/globals.css` with the token file from `design.md`, plus:
   - `body`: background `var(--color-bg)`, color `var(--color-text)`, `font-family: var(--font-body)`, `antialiased`, no `overflow-x: hidden` on `body` or `html` (it breaks `position: sticky`). Use `overflow-x: clip` on `body` if a clip is required.
   - Grain overlay on `body::before` as `design.md` describes.
   - Scrollbar and `::selection` as `design.md` describes.
   - No `scroll-behavior: smooth`.
   - `@media (prefers-reduced-motion: reduce)` sets animation and transition on the marquee and mesh utilities to `none`, and does not zero out every transition on the site.
2. Load Space Grotesk, Inter, and JetBrains Mono with `next/font/google` in `app/layout.tsx`. Variables `--font-space-grotesk`, `--font-inter`, `--font-jetbrains` on `<body>`. Subset `latin`, `display: "swap"`.
3. Add the metadata object from `architecture.md`. No Open Graph image file yet.
4. `<html lang="en">`. Body classes include the three font variables and `font-body bg-bg text-text antialiased`.
5. Delete any leftover default Next stylesheet.

Exit checks:

- `npx tsc --noEmit` and `npm run lint` exit 0
- `app/globals.css` starts with `@import "tailwindcss"`
- No Google Fonts URL anywhere in the repo
- No `tailwind.config.ts`
- The page background token is `#060609`

## Phase 2 — Primitives

Command: `/phase-2`

Allowed new files: `components/ui/MagicButton.tsx`, `components/ui/Badge.tsx`, `components/ui/TextReveal.tsx`, `components/ui/FadeReveal.tsx`.

You may temporarily render these on `app/page.tsx` so they can be seen. That sandbox block is removed in Phase 4. Do not build the hero yet.

- `MagicButton` implements the contract in `design.md`, including coarse pointer and reduced motion. Props: `children`, `variant`, `size`, `href`, `onClick`, `className`, `disabled`, `type`, `ariaLabel`.
- `Badge` is a server-compatible presentational component (no hooks): `children`, `tone` of `violet | cyan | green | dim`.
- `TextReveal` splits words in render, not in an effect and not via `innerHTML`. Each word is an overflow-hidden wrapper and an inner span. `as` defaults to `p`, not `h2`. The hero will pass `as="h1"` later, once, for the whole headline or per line without creating two h1s. IntersectionObserver adds the revealed class once.
- `FadeReveal` is the client wrapper: `direction` `up | down | left | right | none`, `delay`, `once` default true. Translate distance is 16px when `matchMedia('(max-width: 767px)')` matches, else 28px. Reduced motion shows the final state and skips the observer.

Exit checks:

- `npx tsc --noEmit` and `npm run lint` exit 0
- No `any`, no `innerHTML`, no `framer-motion` import (`motion/react` is not required in this phase)
- Button tilt is variable-driven, and disabled under `(pointer: coarse)` and reduced motion

## Phase 3 — Chrome

Command: `/phase-3`

Allowed new files: `components/layout/Navbar.tsx`, `components/layout/Footer.tsx`, `components/layout/ScrollProgress.tsx`. Mount them from `app/page.tsx`, not from `app/layout.tsx`, so a future route does not inherit the marketing nav. You may create `lib/content.ts` in this phase with only `nav`, `tagline`, and `channels`, copied from `docs/content.md`.

- Navbar: fixed, `z-50`. Transparent at top. After 60px of scroll: `backdrop-blur-xl`, `bg-bg/85`, bottom border `border-line`. Transition those with `transition-colors` and `transition-shadow` only, plus opacity if needed. Do not animate `height`.
- Wordmark: `imagen` in `text-text`, `.digital` in `text-violet-l`. A small dot may pulse. Do not scramble it.
- Desktop links from `architecture.md`. Underline via `scaleX` on a pseudo-element, transform only.
- CTA: `MagicButton` `variant="primary"` `size="sm"`, label `Let's talk`, `href="#contact"`.
- Mobile under 768px: button with `aria-expanded` and `aria-controls`. Panel traps focus while open, closes on link click and on Escape, restores focus to the button. Scroll lock uses a class on a page wrapper or `overflow: clip` plus padding compensation. Do not set `overflow: hidden` on `body`.
- `ScrollProgress`: a 2px bar, fixed top, scaleX from scroll position over `document.documentElement` scroll range. Write the transform inside `requestAnimationFrame`. Remove the listener on cleanup. `aria-hidden`.
- Footer: three columns on desktop (brand, services, company), one column on small screens. No Resources column. Column 1 is the wordmark and the tagline from `lib/content.ts`. Link columns only include anchors on this page (`#services`, `#work`, `#process`, `#pricing`, `#contact`, `#faq`). No Privacy, no Terms, no Blog, no social URLs. The social row is omitted.
- Back-to-top: not in this phase.

Exit checks:

- `npx tsc --noEmit` and `npm run lint` exit 0
- Keyboard: Escape closes the mobile panel (code review of the handler is enough if you cannot click)
- No WhatsApp floating button
- Footer has no dead legal links

## Phase 4 — Hero, marquee, services

Command: `/phase-4`

Read `docs/content.md`. Create `lib/content.ts` with `nav`, `tagline`, `channels`, `hero`, `marquee`, and `services`, matching `architecture.md` types. If Phase 3 already created `lib/content.ts`, extend it. Do not change the sentences.

Remove the Phase 2 sandbox from `app/page.tsx`. Order becomes Navbar, Hero, Marquee, Services, Footer.

Allowed new files: `components/sections/Hero.tsx`, `components/sections/Marquee.tsx`, `components/sections/Services.tsx`.

- Hero follows `design.md`. The h1 is the three lines in content, last line uses the gradient utility (add `.gradient-text` once in `globals.css` if it is not there). Subcopy and CTAs use `FadeReveal`. Primary CTA href `#contact`. Ghost CTA href `#work`. Tech strip from content. Scroll cue is a lucide `ChevronDown` with a CSS float, label `Scroll`.
- No scramble effect. No extra headline.
- Marquee: two duplicated tracks so the loop is seamless, masks on the edges, pause on hover, `aria-hidden="true"`, one row below 768px. Rows from content.
- Services: header with the section label, one `TextReveal` h2, one muted paragraph. Grid of 6. `id="services"`. Icons from the lucide map. Number, title `h3`, description, tags, a text link `Learn more` that points at `#contact`. Stagger via `FadeReveal` delay `index * 80`.

Exit checks:

- `npx tsc --noEmit` and `npm run lint` exit 0
- Exactly one `h1` in the tree
- Copy matches `docs/content.md`
- No emoji in the section

## Phase 5 — Work, process, automation

Command: `/phase-5`

Read `docs/content.md`. Add `projects`, `process`, and `automation` to `lib/content.ts`.

Allowed new files: `components/sections/Gallery.tsx`, `components/sections/Process.tsx`, `components/sections/Automation.tsx`, plus local SVG files in `public/work/` named by `slug`. Each SVG is a 1200×800 dark gradient using that project's `from` and `to`, with the project title set in one `<text>` element. No photos, no remote URLs, no emoji.

- Gallery `id="work"`. Header: label, h2, a count of projects, previous and next buttons (`aria-label`). Desktop: tall section, sticky stage, horizontal track driven by scroll progress of that section (transform only). Mobile (`max-width: 767px`): the sticky pin is disabled and the track is a native horizontal scroller with scroll-snap. Buttons still scroll the track. No wheel `preventDefault`. Cards show category (`Badge`), title, summary. Hover may reveal `results`. Use `next/image` or an `<img>` with explicit width and height for the local SVG. Do not use `ssr: false`.
- Process `id="process"`. Four steps. Desktop horizontal, mobile vertical. SVG line animates `stroke-dashoffset` when in view. Reduced motion draws the line immediately.
- Automation `id="automation"`. Copy left, flow right. Five nodes from content. Connectors are CSS. Replay sets a React `key` to remount the diagram. No GSAP.

Mount them after Services and before Footer.

Exit checks:

- `npx tsc --noEmit` and `npm run lint` exit 0
- No `preventDefault` on `wheel`
- No new dependency
- Project copy matches `docs/content.md`

## Phase 6 — Proof and pricing

Command: `/phase-6`

Read `docs/content.md`. Add `stats`, `testimonials`, `pricing`, and `faq` to `lib/content.ts`.

Allowed new files: `components/sections/Stats.tsx`, `components/sections/Testimonials.tsx`, `components/sections/Pricing.tsx`, `components/sections/FAQ.tsx`.

This is the only phase that may import `motion/react`, and only inside `Pricing.tsx`.

- Stats: four figures, count-up once, rAF, ease-out cubic `1 - (1 - t) ** 3`, 1800ms. Reduced motion shows the final number. Labels from content. Do not invent a fifth stat.
- Testimonials: `id` not required in the nav. Snap carousel, dots as buttons with `aria-current`, keyboard can reach the dots. Quote is text, not HTML. Decorative quotation mark is `aria-hidden`.
- Pricing `id="pricing"`. Toggle `One-time` / `Monthly retainer` is a `role="tablist"` or a switch with `aria-pressed` on the active option. Featured plan is the middle one. Price changes use `AnimatePresence`. The word `Custom` does not count up. Unavailable features stay in the list, dimmed, with visually available text (not color alone): the word `Not included`.
- FAQ `id="faq"`. Native `<details>`. `summary` has a class that hides the marker. `aria-expanded` is reflected by the open attribute; do not rebuild an accordion in JS.

Mount after Automation, before Footer.

Exit checks:

- `npx tsc --noEmit` and `npm run lint` exit 0
- `motion/react` appears only in `Pricing.tsx`
- Prices and FAQ answers match `docs/content.md`

## Phase 7 — Contact, SEO, build

Command: `/phase-7`

Read `docs/content.md` and `security.md` again before writing the form.

Allowed new files: `components/sections/Contact.tsx`, `lib/contact-schema.ts`, `lib/actions/contact.ts`, `app/robots.ts`, `app/sitemap.ts`, `app/opengraph-image.tsx`. `app/page.tsx` mounts Contact before Footer. `app/layout.tsx` may only gain metadata fields that `architecture.md` already names.

- Form fields and options are exactly the schema in `docs/content.md`. Labels, not placeholders alone. Honeypot `companyWebsite`.
- Server Action as `architecture.md` and `security.md` describe. Success copy is the unwired-delivery sentence from `security.md`.
- `robots.ts` and `sitemap.ts` as `architecture.md`.
- OG image as `architecture.md`. It must not `fetch` a remote URL.
- Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`. All three exit 0.
- Fix type and lint errors. Do not disable a rule to get there. Do not restyle earlier sections.

Manual checks to report, even if you cannot click them yourself. Read the code and answer yes or no:

- One h1
- Anchors in the navbar match ids on the page
- No WhatsApp control while `whatsappE164` is null
- No Privacy or Terms link
- No forbidden dependency in `package.json`
- Mobile menu closes on Escape
- Form has a label per control

Exit checks:

- `tsc`, `lint`, and `build` exit 0
- The six manual answers are in the final message
- `docs/STATUS.md` ends at `completed: 0, 1, 2, 3, 4, 5, 6, 7` and `current: done`
