# Design — imagen.digital

Dark, precise, expensive. Violet and cyan are accents, not a paint bucket. Space and type do the work. If a decoration does not change the feeling in two seconds, do not add it.

## Tokens

All tokens live in `app/globals.css`. No `tailwind.config.ts`.

This is the file order. `@import` stays first. Do not import fonts here.

```css
@import "tailwindcss";

@property --gradient-angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

@theme inline {
  --color-bg: #060609;
  --color-surface: #0e0e18;
  --color-surface2: #14142a;
  --color-line: rgba(120, 80, 255, 0.14);
  --color-violet: #7c3aed;
  --color-violet-l: #a78bfa;
  --color-violet-d: #5b21b6;
  --color-cyan: #06b6d4;
  --color-cyan-l: #67e8f9;
  --color-green: #10b981;
  --color-text: #f1f5f9;
  --color-muted: #94a3b8;
  --color-dim: #475569;

  --font-display: var(--font-space-grotesk), sans-serif;
  --font-body: var(--font-inter), sans-serif;
  --font-mono: var(--font-jetbrains), sans-serif;

  --ease-spring: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-expo: cubic-bezier(0.16, 1, 0.3, 1);

  --shadow-glow-violet: 0 0 40px rgba(124, 58, 237, 0.35);
  --shadow-glow-cyan: 0 0 40px rgba(6, 182, 212, 0.25);

  --animate-float-slow: float 8s ease-in-out infinite;
  --animate-float-fast: float 5s ease-in-out infinite reverse;
  --animate-mesh-spin: mesh-spin 4s linear infinite;
  --animate-marquee: marquee 28s linear infinite;
  --animate-marquee-rev: marquee-rev 28s linear infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-24px); }
}
@keyframes mesh-spin {
  to { --gradient-angle: 360deg; }
}
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@keyframes marquee-rev {
  from { transform: translateX(-50%); }
  to { transform: translateX(0); }
}
```

`@theme inline` is required. The font values point at runtime variables from `next/font`. A plain `@theme` bakes them at build time and the typeface never applies.

Use the tokens (`bg-bg`, `text-muted`, `border-line`, `font-display`). Do not scatter raw hex through components. The exception is a one-off gradient inside a single component, written once.

## Type

- Display (headings): Space Grotesk, `font-display`, weight 700, `tracking-tight`, `leading-[1.05]`
- Body: Inter, `font-body`
- Meta, numbers, tags: JetBrains Mono, `font-mono`
- Loaded only in `app/layout.tsx` with `next/font/google`, `display: "swap"`, CSS variables `--font-space-grotesk`, `--font-inter`, `--font-jetbrains` on `<body>`
- Fluid display sizes, and nothing larger:
  - hero h1: `text-[clamp(2.75rem,7vw,6rem)]`
  - section h2: `text-[clamp(2.25rem,5vw,4.25rem)]`
- Paragraphs: `text-muted`, `text-base` or `text-lg`, `leading-relaxed`, max width `40rem`
- `text-dim` is for `text-xs` meta only. Never for a sentence.
- One `<h1>`, in the hero. Section titles are `<h2>`. Card titles are `<h3>`.

## Layout

- Content column: `mx-auto w-full max-w-6xl px-5 md:px-8`
- Sections: `py-24 md:py-32`
- The gallery may break out of the column. Nothing else does.
- No horizontal scroll on the page at 390, 768, 1024, or 1440. The gallery's own scroller is the only exception.
- Cards: `bg-surface border border-line rounded-2xl`. Hover may lift `translateY(-4px)` and brighten the border. Do not scale a card past the viewport.
- Section label: a pill, `text-xs font-semibold uppercase tracking-widest text-violet-l`, tinted violet background, a 6px dot. Not an emoji.

## Color behavior

- Page background is `bg-bg`. Surfaces step up to `surface` then `surface2`.
- Violet means action. Cyan means data, time, or a metric. Green means a positive state. Do not introduce orange, pink, or amber systems beyond one star color in testimonials (`text-amber-400` is allowed there only).
- Body text on a tinted card still uses `text-text` or `text-muted`. Do not put `text-dim` on a paragraph.
- Selected text and the 4px scrollbar thumb use violet. Scrollbar styling must not change layout width.

## Motion

CSS first. `motion/react` is allowed in two places only: the pricing toggle (`AnimatePresence`) and nowhere else unless the user asks.

Allowed to animate: `opacity`, `transform`. Never `width`, `height`, `padding`, `margin`, `top`, `left`.

- Reveals: fade plus 16px on small screens and 28px otherwise, 700ms, `--ease-spring`, once, via `IntersectionObserver`. Respect `prefers-reduced-motion` by showing the final state immediately. Do not use the `animation-duration: 0.01ms` hack.
- Marquee: two rows, opposite directions, pause on hover, `aria-hidden="true"`. One row below 768px.
- Orbs: blur, slow float, no pointer events. At `max-width: 767px`, half the desktop size.
- `will-change` is not a default. Do not set it in CSS for idle elements.
- Grain overlay: fixed, `pointer-events: none`, opacity `0.028`, `z-index` under the cursor and under modals but above the page. It must not block clicks.

Do not build:

- A custom cursor, `cursor: none`, or a magnetic cursor
- Lenis or any smooth-scroll library
- GSAP or ScrollTrigger
- Wheel hijacking (`preventDefault` on `wheel` to turn vertical scroll into horizontal)
- A loading intro, a preloader, or a scroll-lock on the hero
- Text scramble on the `<h1>`. The headline is readable on first paint.

## Magic button

The only 3D element. Variants: `primary`, `ghost`, `outline`. Sizes: `sm`, `md`, `lg`.

- It is either a `next/link` or a `<button>`. Never a button inside a link.
- Tilt is CSS: `transform: perspective(700px) rotateX(var(--rx)) rotateY(var(--ry))`. JS only sets `--rx`, `--ry`, `--mx`, `--my`. Max tilt 10deg. It does not write `element.style.transform`.
- Primary ring: `conic-gradient(from var(--gradient-angle), #7c3aed, #06b6d4, #a78bfa, #7c3aed)` on `::before`, spinning with `animate-mesh-spin`. `::after` is an inset fill (`inset: 1.5px`, `#0c0618`) so the gradient reads as a hairline ring, not a solid blob.
- Specular highlight: a `radial-gradient` positioned at `var(--mx) var(--my)`, `pointer-events: none`.
- `@media (pointer: coarse), (prefers-reduced-motion: reduce)` kills the tilt and the spin. The button still looks like a button.
- Focus: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg`. The ring must not be clipped. Do not put `overflow: hidden` on the element that also needs the ring; put it on an inner layer.
- Disabled: `opacity-40` and `pointer-events: none`, plus the native `disabled` attribute when it is a button.

## Signature sections

- Hero: three blurred orbs, a 60px grid at 3% white, a vignette that fades to `bg`. Status pill with a green dot: "Available for new projects". Two CTAs. A tech strip. A scroll cue that is not a second headline.
- Gallery: desktop uses a tall section, a sticky viewport, and `translateX` tied to that section's scroll progress. Mobile uses native horizontal scroll with `scroll-snap`. Arrows and keyboard on desktop. No `ssr: false`.
- Process line: SVG `stroke-dashoffset` when the section enters. No GSAP.
- Stats: one count-up per number, `requestAnimationFrame`, ease-out cubic, 1800ms, once. Prefix and suffix come from content, not from string parsing hacks.
- Testimonials: native `scroll-snap` plus optional drag. Dots are real buttons with `aria-current`.
- Pricing: monthly toggle, featured card has a border and a badge, not a scale that overflows at 390px.
- FAQ: native `<details>`. No Radix. The marker is hidden. Open state tints the border.

## Responsive and focus

Design at 390px first, then 768, 1024, 1440. Tap targets are at least 44px. Every control has a visible focus ring using the same violet ring as the button. Placeholder text is not a label.

## Do not "improve" the look

Do not add glassmorphism on every card, gradient text on every heading, extra orbs, particle fields, a third accent color, or a different typeface. Gradient text is for the last line of the hero and for stat numbers. That is the whole list.
