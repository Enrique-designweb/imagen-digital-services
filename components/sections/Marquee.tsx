import { marquee } from "@/lib/content";

export function MarqueeSection() {
  const sep = marquee.separator;

  return (
    <section className="overflow-hidden border-y border-line py-10" aria-hidden="true">
      {/* Row 1 — forward */}
      <div className="[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {marquee.rows[0].map((item, i) => (
                <span key={`${copy}-${i}`} className="flex items-center">
                  <span className="px-6 font-mono text-sm text-muted">{item}</span>
                  <span className="select-none font-mono text-xs text-violet-l" aria-hidden="true">
                    {sep}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — reverse, desktop only */}
      <div className="mt-4 hidden md:block [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex whitespace-nowrap animate-marquee-rev hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {marquee.rows[1].map((item, i) => (
                <span key={`${copy}-${i}`} className="flex items-center">
                  <span className="px-6 font-mono text-sm text-muted">{item}</span>
                  <span className="select-none font-mono text-xs text-cyan-l" aria-hidden="true">
                    {sep}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
