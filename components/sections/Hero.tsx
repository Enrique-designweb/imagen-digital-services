"use client";

import { ChevronDown } from "lucide-react";
import { FadeReveal } from "@/components/ui/FadeReveal";
import { MagicButton } from "@/components/ui/MagicButton";
import { hero } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Orb 1 — violet, top-left */}
      <div
        className="pointer-events-none absolute top-[-10%] left-[-5%] h-[300px] w-[300px] rounded-full bg-violet/20 blur-[80px] animate-float-slow md:h-[600px] md:w-[600px] md:blur-[120px]"
        aria-hidden="true"
      />
      {/* Orb 2 — cyan, top-right */}
      <div
        className="pointer-events-none absolute top-[20%] right-[-10%] h-[200px] w-[200px] rounded-full bg-cyan/15 blur-[60px] animate-float-fast md:h-[400px] md:w-[400px] md:blur-[100px]"
        aria-hidden="true"
      />
      {/* Orb 3 — violet-d, bottom-center */}
      <div
        className="pointer-events-none absolute bottom-[5%] left-[25%] h-[150px] w-[150px] rounded-full bg-violet-d/20 blur-[50px] animate-float-slow md:h-[320px] md:w-[320px] md:blur-[80px]"
        aria-hidden="true"
      />

      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      {/* Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 50% at 50% 100%,transparent 30%,var(--color-bg) 70%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 md:px-8 pt-32 pb-24">
        {/* Status pill */}
        <FadeReveal direction="up" delay={0}>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-green/20 bg-green/10 px-3 py-1">
            <span
              className="size-[6px] rounded-full bg-green animate-[pulse_2s_ease-in-out_infinite]"
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-green">
              {hero.status}
            </span>
          </div>
        </FadeReveal>

        {/* h1 — one element, three visual lines */}
        <h1 className="mb-8 font-display text-[clamp(2.75rem,7vw,6rem)] font-bold tracking-tight leading-[1.05]">
          <span className="block text-text">{hero.h1[0]}</span>
          <span className="block text-text">{hero.h1[1]}</span>
          <span className="block gradient-text">{hero.h1[2]}</span>
        </h1>

        {/* Subcopy */}
        <FadeReveal direction="up" delay={100}>
          <p className="mb-10 max-w-[40rem] text-lg text-muted leading-relaxed">
            {hero.subcopy}
          </p>
        </FadeReveal>

        {/* CTAs */}
        <FadeReveal direction="up" delay={200}>
          <div className="mb-16 flex flex-wrap gap-4">
            <MagicButton variant="primary" size="lg" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
            </MagicButton>
            <MagicButton variant="ghost" size="lg" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </MagicButton>
          </div>
        </FadeReveal>

        {/* Tech strip */}
        <FadeReveal direction="up" delay={300}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-dim">
              {hero.techLabel}
            </span>
            <span className="text-xs text-dim" aria-hidden="true">·</span>
            {hero.tech.map((item) => (
              <span
                key={item}
                className="rounded border border-line bg-surface px-2 py-0.5 font-mono text-xs text-muted"
              >
                {item}
              </span>
            ))}
          </div>
        </FadeReveal>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-dim"
        aria-label="Scroll"
      >
        <span className="font-mono text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown size={16} className="animate-float-fast" aria-hidden="true" />
      </div>
    </section>
  );
}
