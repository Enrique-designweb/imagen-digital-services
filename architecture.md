# Architecture — imagen.digital

One marketing page. Server Components by default. Client Components are leaves, not the page.

## Allowed dependencies

From `create-next-app` (do not remove): `next@16`, `react@19`, `react-dom`, `tailwindcss@4`, TypeScript, ESLint.

Add only these, in Phase 0:

- `motion` (import from `motion/react`, and only where `design.md` allows)
- `clsx`
- `tailwind-merge`
- `lucide-react`
- `react-hook-form`
- `@hookform/resolvers`
- `zod`

Forbidden: `gsap`, `@gsap/react`, `lenis`, `@studio-freight/lenis`, `framer-motion`, `@radix-ui/*`, any icon pack besides lucide, any CSS-in-JS runtime.

## Tree

```text
app/
  layout.tsx          Server. Fonts, metadata, grain via body class. No cursor provider.
  page.tsx            Server. Composes sections in order. No 'use client'.
  globals.css         Tokens and the few global rules from design.md
  robots.ts
  sitemap.ts
  opengraph-image.tsx Phase 7 only
components/
  ui/                 MagicButton, Badge, TextReveal, FadeReveal
  layout/             Navbar, Footer, ScrollProgress
  sections/           One file per section, named as in the phase that creates it
lib/
  utils.ts            cn()
  content.ts          All copy. Types below. No JSX.
  contact-schema.ts   Zod schema shared by the form and the Server Action
  actions/
    contact.ts        'use server'
hooks/                Only if a hook is used by two components. Otherwise keep it local.
public/
  work/               Local SVG covers. No remote images.
```

Do not add `components/providers/LenisProvider.tsx` or `CursorProvider.tsx`. Do not add barrel `index.ts` files. They pull client modules into the server graph by accident.

`middleware.ts` and `proxy.ts` do not exist on this site.

## Server and client

| File | Boundary |
|---|---|
| `app/layout.tsx`, `app/page.tsx`, `Footer`, `Marquee`, `FAQ` | Server. FAQ uses `<details>` with no JS. |
| `Navbar`, `ScrollProgress`, `MagicButton`, `TextReveal`, `FadeReveal`, `Hero` (orbs + scroll cue), gallery, process line, automation replay, stats, testimonials, pricing, contact form | Client, because they need state, observers, or events |

A section file may be a Server Component that renders a client leaf. Prefer that to marking the whole section as client. Pass plain props (strings, numbers, arrays of plain objects). Do not pass functions or class instances from server to client.

`app/page.tsx` imports section components and renders them in this order, as each phase adds them:

1. Navbar
2. Hero
3. Marquee
4. Services (`id="services"`)
5. Gallery (`id="work"`)
6. Process (`id="process"`)
7. Automation (`id="automation"`)
8. Stats
9. Testimonials
10. Pricing (`id="pricing"`)
11. FAQ (`id="faq"`)
12. Contact (`id="contact"`)
13. Footer

Navbar anchors, exact: `#services`, `#work`, `#process`, `#pricing`, `#contact`.

## Content

`lib/content.ts` is the only place copy lives. Components do not contain marketing sentences. The strings come from `docs/content.md` when the phase that needs them says to read it. Do not rewrite, "improve", or translate that copy. Do not add clients, prices, or stats.

Shape, named exports, no default export:

```ts
export const nav = [{ href: "#services", label: "Services" }] as const

export type Service = {
  num: string
  icon: "Target" | "Bot" | "Settings" | "ShoppingBag" | "Zap" | "Wrench"
  title: string
  description: string
  tags: readonly string[]
}

export type Project = {
  slug: string
  title: string
  category: string
  from: string
  to: string
  summary: string
  results: readonly string[]
}

export const channels = {
  email: "hello@imagendigital.com",
  whatsappE164: null,
  bookingUrl: null,
} as const
```

Icons are lucide component names, mapped in the component with an explicit record. Do not index `lucide-react` with a dynamic string that defeats tree-shaking (`import * as Icons`).

`channels.whatsappE164 === null` means the WhatsApp card and the floating button are not rendered. Same for `bookingUrl`. Do not substitute a fake link.

## Contact data flow

`components/sections/Contact.tsx` is a client form. It calls `submitContact` in `lib/actions/contact.ts`.

- Schema in `lib/contact-schema.ts` (`zod`).
- The action parses `FormData`, checks the honeypot, and returns `{ ok: true } | { ok: false, message: string, fieldErrors?: Record<string, string> }`.
- It does not send email in these phases.
- `useActionState` (React 19) holds the result. `react-hook-form` may run client validation with the same schema. Do not keep a second, divergent schema.

## Metadata

In `app/layout.tsx`:

```ts
title: { default: "Imagen Digital Services", template: "%s | Imagen Digital" }
description: "Websites, AI systems, and automations engineered for growth. Build. Automate. Dominate."
```

Also set `metadataBase` to `https://imagendigital.com` only as a string constant for canonical URLs. Do not fetch it. `robots.ts` allows `/` and points at `https://imagendigital.com/sitemap.xml`. `sitemap.ts` lists `/` only.

Phase 7 adds `app/opengraph-image.tsx` with `ImageResponse`: dark background `#060609`, the wordmark, one violet-to-cyan line. No remote image fetch inside it.

## Code style

- TypeScript strict. No `any`, no `as any`, no non-null assertions to silence the compiler.
- Named exports for components and lib modules. Default exports only where Next requires them (`page`, `layout`, `robots`, `sitemap`, `opengraph-image`, the Server Action file may use named `submitContact` only).
- `cn()` from `lib/utils.ts` is the only class joiner.
- Refs are typed (`useRef<HTMLButtonElement>(null)`). A polymorphic button/link uses two wrappers or a narrow union, not `ref as any`.
- Effects have a cleanup (observers, rAF, listeners).
- No `console.log` left in source.
- Match the surrounding file. Do not reformat the repo.

## Config you do not touch

- Do not delete `cacheComponents` or `partialPrefetching` if the scaffold added them.
- Do not add `experimental` keys.
- Do not add `images.remotePatterns`.
- Do not set `eslint.ignoreDuringBuilds` or `typescript.ignoreBuildErrors`.
- Path alias stays `@/*`.
