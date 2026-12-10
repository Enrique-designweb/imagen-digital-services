import Link from "next/link";
import { tagline, channels, serviceLinks } from "@/lib/content";
import { Logo } from "@/components/ui/Logo";

const companyLinks = [
  { href: "#process", label: "Process" },
  { href: "#work", label: "Work" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
] as const;

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Column 1 — Brand */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm w-fit"
              aria-label="Imagen Digital — home"
            >
              <Logo />
            </Link>
            <p className="text-muted text-sm leading-relaxed max-w-[22rem]">{tagline}</p>
            <a
              href={`mailto:${channels.email}`}
              className="text-sm text-violet-l hover:text-violet transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm w-fit"
            >
              {channels.email}
            </a>
          </div>

          {/* Column 2 — Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-dim mb-5 font-mono">
              Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((title) => (
                <li key={title}>
                  <a
                    href="#contact"
                    className="text-sm text-muted hover:text-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm"
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Company */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-dim mb-5 font-mono">
              Company
            </h3>
            <ul className="flex flex-col gap-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-line">
          <p className="text-xs text-dim font-mono">
            © {year} Imagen Digital. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
