"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { nav } from "@/lib/content";
import { MagicButton } from "@/components/ui/MagicButton";
import { Logo } from "@/components/ui/Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuId = "mobile-menu";
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keyboard trap + Escape close
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    // Focus first link
    firstLinkRef.current?.focus();

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Scroll lock via class on a wrapper — using overflow:clip on body is forbidden
  // We add padding-right compensation via a data attribute approach on the page wrapper
  useEffect(() => {
    const wrapper = document.getElementById("page-wrapper");
    if (!wrapper) return;
    if (open) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      wrapper.style.overflow = "clip";
      wrapper.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      wrapper.style.overflow = "";
      wrapper.style.paddingRight = "";
    }
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-colors transition-shadow duration-300",
        scrolled
          ? "backdrop-blur-xl bg-bg/85 border-b border-line shadow-[0_1px_0_0_rgba(120,80,255,0.14)]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm"
          aria-label="Imagen Digital — home"
        >
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm text-muted hover:text-text transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm group"
            >
              {item.label}
              <span
                className="absolute -bottom-0.5 left-0 h-px w-full bg-violet-l origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 var(--ease-spring)"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex">
          <MagicButton variant="primary" size="sm" href="#contact">
            Let&apos;s talk
          </MagicButton>
        </div>

        {/* Mobile toggle */}
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 text-muted hover:text-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile panel */}
      <div
        id={menuId}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={cn(
          "md:hidden absolute top-16 left-0 right-0 bg-surface border-b border-line transition-all duration-300",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <nav className="flex flex-col px-5 py-6 gap-1" aria-label="Mobile navigation">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              ref={i === 0 ? firstLinkRef : undefined}
              onClick={closeMenu}
              className="py-3 text-base text-muted hover:text-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4">
            <MagicButton variant="primary" size="sm" href="#contact" onClick={closeMenu} className="w-full justify-center">
              Let&apos;s talk
            </MagicButton>
          </div>
        </nav>
      </div>
    </header>
  );
}
