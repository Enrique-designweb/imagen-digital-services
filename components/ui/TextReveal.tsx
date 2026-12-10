"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type As = "h1" | "h2" | "h3" | "h4" | "p" | "span";

interface TextRevealProps {
  children: string;
  as?: As;
  className?: string;
  delay?: number;
}

export function TextReveal({ children, as: Tag = "p", className, delay = 0 }: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.querySelectorAll<HTMLElement>(".tr-word-inner").forEach((w) => {
        w.style.transform = "translateY(0)";
        w.style.opacity = "1";
      });
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("tr-revealed");
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = children.split(" ");

  return (
    <Tag
      ref={ref as React.Ref<HTMLElement> & React.Ref<HTMLHeadingElement>}
      className={cn("tr-root", className)}
    >
      {words.map((word, i) => (
        <span key={i} className="tr-word inline-block overflow-hidden">
          <span
            className="tr-word-inner inline-block"
            style={{ transitionDelay: `${delay + i * 40}ms` }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
