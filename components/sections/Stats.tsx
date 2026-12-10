"use client";

import { useRef, useEffect, useState } from "react";
import { FadeReveal } from "@/components/ui/FadeReveal";
import { stats, type Stat } from "@/lib/content";

function StatItem({ stat, inView }: { stat: Stat; inView: boolean }) {
  const numRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;

    const el = numRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const startTime = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - startTime) / 1800, 1);
      const eased = 1 - (1 - t) ** 3;
      el.textContent = `${stat.prefix}${Math.round(eased * stat.value)}${stat.suffix}`;
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [inView, stat.prefix, stat.value, stat.suffix]);

  return (
    <div className="flex flex-col items-center text-center md:items-start md:text-left">
      <span
        ref={numRef}
        className="gradient-text font-display text-5xl font-bold leading-none tracking-tight md:text-6xl"
        aria-live="off"
      >
        {stat.prefix}
        {stat.value}
        {stat.suffix}
      </span>
      <div className="mt-3 text-sm font-semibold text-text">{stat.label}</div>
      <div className="mt-1 font-mono text-xs text-dim">{stat.sub}</div>
    </div>
  );
}

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-surface py-24 md:py-32">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-12">
          {stats.map((stat, i) => (
            <FadeReveal key={stat.label} direction="up" delay={i * 100}>
              <StatItem stat={stat} inView={inView} />
            </FadeReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
