"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { FadeReveal } from "@/components/ui/FadeReveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { projects, gallerySection } from "@/lib/content";

export function Gallery() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const getOvershoot = useCallback((): number => {
    const track = trackRef.current;
    if (!track) return 0;
    return Math.max(0, track.scrollWidth - window.innerWidth);
  }, []);

  const updateHeight = useCallback(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;
    if (window.matchMedia("(max-width: 767px)").matches) {
      gallery.style.height = "";
      return;
    }
    const overshoot = getOvershoot();
    gallery.style.height = `calc(100vh + ${overshoot}px)`;
  }, [getOvershoot]);

  useEffect(() => {
    const id = requestAnimationFrame(updateHeight);
    window.addEventListener("resize", updateHeight);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", updateHeight);
    };
  }, [updateHeight]);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        if (window.matchMedia("(max-width: 767px)").matches) return;
        const gallery = galleryRef.current;
        const track = trackRef.current;
        if (!gallery || !track) return;
        const overshoot = Math.max(0, track.scrollWidth - window.innerWidth);
        if (overshoot <= 0) return;
        const rect = gallery.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, -rect.top / overshoot));
        track.style.transform = `translateX(${-progress * overshoot}px)`;
        const newIdx = Math.round(progress * (projects.length - 1));
        setCurrentIndex((prev) => (prev === newIdx ? prev : newIdx));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const navigate = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(projects.length - 1, index));
      setCurrentIndex(clamped);
      const gallery = galleryRef.current;
      const track = trackRef.current;
      if (!gallery || !track) return;
      if (window.matchMedia("(max-width: 767px)").matches) {
        const card = track.children[clamped] as HTMLElement;
        if (card) track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
      } else {
        const overshoot = Math.max(0, track.scrollWidth - window.innerWidth);
        const p = projects.length > 1 ? clamped / (projects.length - 1) : 0;
        const galleryTop =
          gallery.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({ top: galleryTop + p * overshoot, behavior: "smooth" });
      }
    },
    []
  );

  const countLabel = `${String(projects.length).padStart(2, "0")} projects`;

  return (
    <section id="work">
      {/* Header */}
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8 pb-12 pt-24 md:pt-32">
        <FadeReveal direction="up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet/20 bg-violet/10 px-3 py-1">
            <span
              className="size-[6px] rounded-full bg-violet-l"
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-l">
              {gallerySection.label}
            </span>
          </div>
        </FadeReveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <TextReveal
            as="h2"
            className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-bold tracking-tight leading-[1.05] text-text"
          >
            {`${gallerySection.h2[0]} ${gallerySection.h2[1]}`}
          </TextReveal>
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-dim">{countLabel}</span>
            <div className="flex gap-2">
              <button
                onClick={() => navigate(currentIndex - 1)}
                disabled={currentIndex === 0}
                aria-label="Previous project"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-violet/40 hover:text-text disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                onClick={() => navigate(currentIndex + 1)}
                disabled={currentIndex === projects.length - 1}
                aria-label="Next project"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-violet/40 hover:text-text disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery scroll area — tall on desktop, flow on mobile */}
      <div ref={galleryRef} className="relative md:min-h-screen">
        {/* Sticky stage — full viewport on desktop */}
        <div className="md:sticky md:top-0 md:h-screen md:overflow-hidden">
          {/* Track — scroll container on mobile, transform target on desktop */}
          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto [scroll-snap-type:x_mandatory] pb-8 pl-5 md:overflow-x-visible md:[scroll-snap-type:none] md:h-full md:items-center md:pl-8 md:pb-0"
          >
            {projects.map((project) => (
              <article
                key={project.slug}
                className="group relative min-w-[min(85vw,320px)] flex-shrink-0 overflow-hidden rounded-2xl border border-line bg-surface [scroll-snap-align:start] flex flex-col md:min-w-[520px] md:[scroll-snap-align:none]"
              >
                {/* Cover with hover results overlay */}
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={`/work/${project.slug}.svg`}
                    alt={project.title}
                    width={1200}
                    height={800}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-3 bg-bg/85 p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {project.results.map((r) => (
                      <span
                        key={r}
                        className="rounded-full border border-cyan/30 bg-surface px-3 py-1 font-mono text-sm font-semibold text-cyan-l"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
                {/* Card body */}
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet/20 bg-violet/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-violet-l w-fit">
                    {project.category}
                  </span>
                  <h3 className="font-display text-xl font-bold text-text">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
