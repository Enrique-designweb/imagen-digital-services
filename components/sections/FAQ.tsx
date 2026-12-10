import { ChevronDown } from "lucide-react";
import { FadeReveal } from "@/components/ui/FadeReveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { faqSection, faqItems } from "@/lib/content";

export function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        {/* Header */}
        <FadeReveal direction="up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet/20 bg-violet/10 px-3 py-1">
            <span
              className="size-[6px] rounded-full bg-violet-l"
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-l">
              {faqSection.label}
            </span>
          </div>
        </FadeReveal>
        <FadeReveal direction="up" delay={80}>
          <TextReveal
            as="h2"
            className="mb-12 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-bold tracking-tight leading-[1.05] text-text"
          >
            {faqSection.h2}
          </TextReveal>
        </FadeReveal>

        {/* FAQ items */}
        <div className="max-w-3xl">
          {faqItems.map((item, i) => (
            <FadeReveal key={item.q} direction="up" delay={i * 40}>
              <details className="group border-b border-line [open]:border-b-violet/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-text transition-colors hover:text-violet-l [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown
                    size={18}
                    className="flex-shrink-0 text-muted transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-6 text-sm text-muted leading-relaxed">
                  {item.a}
                </p>
              </details>
            </FadeReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
