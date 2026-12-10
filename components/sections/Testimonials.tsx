"use client";

import { useRef, useEffect, useState } from "react";
import { Star } from "lucide-react";
import { FadeReveal } from "@/components/ui/FadeReveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { testimonials, testimonialsSection } from "@/lib/content";

export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      if (!track.offsetWidth) return;
      const idx = Math.round(track.scrollLeft / track.offsetWidth);
      setActive(Math.min(idx, testimonials.length - 1));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[i] as HTMLElement;
    if (card) track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
    setActive(i);
  };

  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        {/* Header */}
        <FadeReveal direction="up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet/20 bg-violet/10 px-3 py-1">
            <span
              className="size-[6px] rounded-full bg-violet-l"
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-l">
              {testimonialsSection.label}
            </span>
          </div>
        </FadeReveal>
        <FadeReveal direction="up" delay={80}>
          <TextReveal
            as="h2"
            className="mb-12 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-bold tracking-tight leading-[1.05] text-text"
          >
            {testimonialsSection.h2}
          </TextReveal>
        </FadeReveal>

        {/* Carousel */}
        <div className="relative">
          {/* Track */}
          <div
            ref={trackRef}
            className="flex overflow-x-auto [scroll-snap-type:x_mandatory] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="min-w-full flex-shrink-0 [scroll-snap-align:start] pr-0 md:pr-8"
              >
                <figure className="rounded-2xl border border-line bg-surface p-6 md:p-10">
                  {/* Stars */}
                  <div
                    className="mb-6"
                    aria-label="5 out of 5 stars"
                  >
                    <div
                      aria-hidden="true"
                      className="flex gap-1"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          size={14}
                          className="fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Quote */}
                  <blockquote className="mb-8">
                    <span
                      aria-hidden="true"
                      className="mb-2 block font-serif text-5xl leading-none text-violet/25 select-none"
                    >
                      &ldquo;
                    </span>
                    <p className="max-w-[40rem] text-base text-text leading-relaxed">
                      {t.quote}
                    </p>
                  </blockquote>

                  {/* Author */}
                  <figcaption className="flex flex-wrap items-center gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-violet/15 font-display text-sm font-bold text-violet-l">
                      {t.initials}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-text">
                        {t.name}
                      </div>
                      <div className="font-mono text-xs text-muted">
                        {t.role} · {t.company}
                      </div>
                    </div>
                    <span className="ml-auto rounded-full border border-cyan/20 bg-cyan/5 px-2.5 py-0.5 font-mono text-[11px] text-cyan-l whitespace-nowrap">
                      {t.tag}
                    </span>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div
            className="mt-8 flex justify-center gap-2"
            role="group"
            aria-label="Testimonial navigation"
          >
            {testimonials.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => goTo(i)}
                className="h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                style={{
                  width: i === active ? "24px" : "8px",
                  backgroundColor:
                    i === active
                      ? "var(--color-violet-l)"
                      : "rgba(120,80,255,0.25)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
