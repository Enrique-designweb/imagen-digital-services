"use client";

import { useState } from "react";
import {
  Bot,
  Waypoints,
  PenLine,
  ChartColumn,
  ClipboardList,
  MessageCircle,
  FolderKanban,
  CalendarCheck,
  RotateCcw,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { FadeReveal } from "@/components/ui/FadeReveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagicButton } from "@/components/ui/MagicButton";
import { automationSection } from "@/lib/content";
import type { AutomationFeature, AutomationNode } from "@/lib/content";

const featureIconMap: Record<AutomationFeature["icon"], LucideIcon> = {
  Bot,
  Waypoints,
  PenLine,
  ChartColumn,
};

const nodeIconMap: Record<AutomationNode["icon"], LucideIcon> = {
  ClipboardList,
  Bot,
  MessageCircle,
  FolderKanban,
  CalendarCheck,
};

const toneClass: Record<AutomationNode["tone"], string> = {
  violet: "bg-violet/15 text-violet-l",
  cyan: "bg-cyan/15 text-cyan-l",
  green: "bg-green/15 text-green",
};

export function Automation() {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <section id="automation" className="py-24 md:py-32">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-24">
          {/* Left column */}
          <div>
            <FadeReveal direction="up">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet/20 bg-violet/10 px-3 py-1">
                <span
                  className="size-[6px] rounded-full bg-violet-l"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-l">
                  {automationSection.label}
                </span>
              </div>
            </FadeReveal>
            <FadeReveal direction="up" delay={80}>
              <TextReveal
                as="h2"
                className="mb-5 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-bold tracking-tight leading-[1.05] text-text"
              >
                {`${automationSection.h2[0]} ${automationSection.h2[1]}`}
              </TextReveal>
            </FadeReveal>
            <FadeReveal direction="up" delay={160}>
              <p className="mb-10 max-w-[40rem] text-base text-muted leading-relaxed">
                {automationSection.intro}
              </p>
            </FadeReveal>

            {/* Features */}
            <div className="mb-10 flex flex-col gap-5">
              {automationSection.features.map((f, i) => {
                const Icon = featureIconMap[f.icon];
                return (
                  <FadeReveal key={f.title} direction="up" delay={240 + i * 80}>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-violet/10 text-violet-l">
                        <Icon size={18} aria-hidden="true" />
                      </div>
                      <div>
                        <div className="mb-0.5 text-sm font-semibold text-text">
                          {f.title}
                        </div>
                        <div className="text-sm text-muted leading-relaxed">
                          {f.description}
                        </div>
                      </div>
                    </div>
                  </FadeReveal>
                );
              })}
            </div>

            <FadeReveal direction="up" delay={560}>
              <MagicButton
                variant="primary"
                size="md"
                href={automationSection.cta.href}
              >
                {automationSection.cta.label}
              </MagicButton>
            </FadeReveal>
          </div>

          {/* Right column — flow diagram */}
          <div>
            <div className="mb-5 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-dim">
                {automationSection.flowTitle}
              </span>
              <button
                onClick={() => setReplayKey((k) => k + 1)}
                className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-violet/40 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <RotateCcw size={11} aria-hidden="true" />
                {automationSection.replayLabel}
              </button>
            </div>

            {/* Diagram — remounted on replay via key */}
            <div key={replayKey} className="flex flex-col">
              {automationSection.nodes.map((node, i) => {
                const Icon = nodeIconMap[node.icon];
                const isLast = i === automationSection.nodes.length - 1;
                return (
                  <div key={i}>
                    <FadeReveal direction="up" delay={i * 150}>
                      <div className="flex items-start gap-4 rounded-xl border border-line bg-surface p-4">
                        {/* Icon */}
                        <div
                          className={cn(
                            "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg",
                            toneClass[node.tone]
                          )}
                        >
                          <Icon size={18} aria-hidden="true" />
                        </div>
                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-0.5">
                            <span className="text-sm font-semibold text-text">
                              {node.label}
                            </span>
                            {node.badge && (
                              <span className="rounded-full border border-violet/20 bg-violet/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-violet-l">
                                {node.badge}
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-muted">
                            {node.sublabel}
                          </span>
                        </div>
                      </div>
                    </FadeReveal>

                    {/* Connector */}
                    {!isLast && node.via && (
                      <div className="ml-5 my-1 flex items-center gap-3">
                        <div className="h-5 w-px border-l border-dashed border-line" />
                        <span className="font-mono text-[10px] text-dim">
                          {node.via}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
