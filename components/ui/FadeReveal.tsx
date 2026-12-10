"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "none";

interface FadeRevealProps {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number;
  once?: boolean;
  className?: string;
}

function getTranslate(direction: Direction, distance: number): string {
  switch (direction) {
    case "up": return `translateY(${distance}px)`;
    case "down": return `translateY(-${distance}px)`;
    case "left": return `translateX(${distance}px)`;
    case "right": return `translateX(-${distance}px)`;
    case "none": return "none";
  }
}

export function FadeReveal({
  children,
  direction = "up",
  delay = 0,
  once = true,
  className,
}: FadeRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const distance = isMobile ? 16 : 28;
    const translate = getTranslate(direction, distance);

    el.style.opacity = "0";
    el.style.transform = direction === "none" ? "none" : translate;
    el.style.transition = `opacity 700ms var(--ease-spring) ${delay}ms, transform 700ms var(--ease-spring) ${delay}ms`;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "none";
          if (once) observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [direction, delay, once]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
