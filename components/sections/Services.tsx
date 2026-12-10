import { Target, Bot, Settings, ShoppingBag, Zap, Wrench } from "lucide-react";
import { FadeReveal } from "@/components/ui/FadeReveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { services, servicesSection } from "@/lib/content";

const iconMap = {
  Target,
  Bot,
  Settings,
  ShoppingBag,
  Zap,
  Wrench,
} as const;

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        {/* Section label */}
        <FadeReveal direction="up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet/20 bg-violet/10 px-3 py-1">
            <span className="size-[6px] rounded-full bg-violet-l" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-l">
              {servicesSection.label}
            </span>
          </div>
        </FadeReveal>

        {/* h2 */}
        <TextReveal
          as="h2"
          className="mb-6 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-bold tracking-tight leading-[1.05] text-text"
        >
          {`${servicesSection.h2[0]} ${servicesSection.h2[1]}`}
        </TextReveal>

        {/* Intro */}
        <FadeReveal direction="up" delay={100}>
          <p className="mb-16 max-w-[40rem] text-lg text-muted leading-relaxed">
            {servicesSection.intro}
          </p>
        </FadeReveal>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <FadeReveal key={service.num} direction="up" delay={index * 80}>
                <article className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-surface p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-violet/40">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-dim">{service.num}</span>
                    <Icon size={18} className="text-violet-l" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="mb-2 font-display text-lg font-bold text-text">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">{service.description}</p>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-line bg-bg px-2 py-0.5 font-mono text-xs text-dim"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={servicesSection.cardLink.href}
                    className="mt-auto w-fit rounded-sm text-sm text-violet-l transition-colors hover:text-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    {servicesSection.cardLink.label} →
                  </a>
                </article>
              </FadeReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
