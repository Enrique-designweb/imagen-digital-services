"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { FadeReveal } from "@/components/ui/FadeReveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagicButton } from "@/components/ui/MagicButton";
import { pricingSection, pricingPlans } from "@/lib/content";

type Tab = "one-time" | "monthly";

export function Pricing() {
  const [tab, setTab] = useState<Tab>("one-time");

  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        {/* Header */}
        <FadeReveal direction="up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet/20 bg-violet/10 px-3 py-1">
            <span
              className="size-[6px] rounded-full bg-violet-l"
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-l">
              {pricingSection.label}
            </span>
          </div>
        </FadeReveal>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <FadeReveal direction="up" delay={80}>
            <TextReveal
              as="h2"
              className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-bold tracking-tight leading-[1.05] text-text"
            >
              {`${pricingSection.h2[0]} ${pricingSection.h2[1]}`}
            </TextReveal>
          </FadeReveal>

          {/* Toggle */}
          <FadeReveal direction="up" delay={160}>
            <div
              role="tablist"
              aria-label="Pricing period"
              className="inline-flex rounded-full border border-line bg-surface p-1"
            >
              {(["one-time", "monthly"] as const).map((t, i) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={cn(
                    "rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
                    tab === t
                      ? "bg-violet text-white"
                      : "text-muted hover:text-text"
                  )}
                >
                  {pricingSection.toggleLabels[i]}
                </button>
              ))}
            </div>
          </FadeReveal>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {pricingPlans.map((plan, i) => (
            <FadeReveal key={plan.name} direction="up" delay={i * 100}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border bg-surface p-8",
                  plan.featured
                    ? "border-violet/50"
                    : "border-line"
                )}
              >
                {/* Featured badge */}
                {plan.featured && plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="rounded-full border border-violet/40 bg-violet/15 px-3 py-1 font-mono text-xs font-semibold text-violet-l whitespace-nowrap">
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Plan name */}
                <h3 className="mb-4 font-display text-lg font-bold text-text">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mb-2 h-14 overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${plan.name}-${tab}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.15 }}
                    >
                      <span
                        className={cn(
                          "font-display text-4xl font-bold tracking-tight",
                          plan.featured ? "text-violet-l" : "text-text"
                        )}
                      >
                        {tab === "one-time"
                          ? plan.prices.oneTime
                          : plan.prices.monthly}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Description */}
                <p className="mb-6 text-sm text-muted leading-relaxed">
                  {plan.text}
                </p>

                {/* Features */}
                <ul className="mb-8 flex flex-1 flex-col gap-3">
                  {plan.included.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-text"
                    >
                      <Check
                        size={15}
                        className="mt-0.5 flex-shrink-0 text-green"
                        aria-hidden="true"
                      />
                      {f}
                    </li>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-sm text-dim"
                    >
                      <Minus
                        size={15}
                        className="flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{f}</span>
                      <span className="ml-auto whitespace-nowrap font-mono text-xs">
                        Not included
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <MagicButton
                  href={plan.cta.href}
                  variant={plan.featured ? "primary" : "ghost"}
                  size="md"
                  className="w-full justify-center"
                >
                  {plan.cta.label}
                </MagicButton>
              </div>
            </FadeReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
