"use client";

import { useRef, useState, useEffect } from "react";
import { FadeReveal } from "@/components/ui/FadeReveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { processSection } from "@/lib/content";

export function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setDrawn(true));
      return () => cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" className="py-24 md:py-32">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        {/* Header */}
        <FadeReveal direction="up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet/20 bg-violet/10 px-3 py-1">
            <span
              className="size-[6px] rounded-full bg-violet-l"
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-l">
              {processSection.label}
            </span>
          </div>
        </FadeReveal>
        <FadeReveal direction="up" delay={80}>
          <TextReveal
            as="h2"
            className="mb-16 md:mb-20 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-bold tracking-tight leading-[1.05] text-text"
          >
            {`${processSection.h2[0]} ${processSection.h2[1]}`}
          </TextReveal>
        </FadeReveal>

        {/* Steps with connecting line */}
        <div ref={sectionRef} className="relative">
          {/* SVG connector — desktop only */}
          <svg
            className="pointer-events-none absolute top-7 left-0 right-0 hidden h-px w-full md:block"
            style={{ overflow: "visible" }}
            viewBox="0 0 1000 1"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="proc-line-grad"
                x1="0"
                y1="0"
                x2="1"
                y2="0"
              >
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            <line
              x1="125"
              y1="0.5"
              x2="875"
              y2="0.5"
              stroke="url(#proc-line-grad)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              style={{
                strokeDasharray: 750,
                strokeDashoffset: drawn ? 0 : 750,
                transition: drawn
                  ? "stroke-dashoffset 1.5s var(--ease-expo)"
                  : "none",
              }}
            />
          </svg>

          {/* Steps grid */}
          <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8">
            {processSection.steps.map((step, i) => (
              <FadeReveal key={step.num} direction="up" delay={i * 100}>
                <div>
                  {/* Number circle */}
                  <div className="relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-line bg-bg">
                    <span className="font-mono text-sm font-semibold text-violet-l">
                      {step.num}
                    </span>
                  </div>
                  {/* Timeframe */}
                  <div className="mb-2 font-mono text-xs text-cyan-l">
                    {step.timeframe}
                  </div>
                  {/* Title */}
                  <h3 className="mb-2 font-display text-lg font-bold text-text">
                    {step.title}
                  </h3>
                  {/* Description */}
                  <p className="mb-4 text-sm text-muted leading-relaxed">
                    {step.description}
                  </p>
                  {/* Deliverables */}
                  <ul className="flex flex-col gap-1.5">
                    {step.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-center gap-2 font-mono text-xs text-dim"
                      >
                        <span
                          className="size-1 rounded-full bg-violet-l/50 flex-shrink-0"
                          aria-hidden="true"
                        />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
