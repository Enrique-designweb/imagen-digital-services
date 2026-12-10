"use client";

import Link from "next/link";
import { useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface MagicButtonProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-4 text-sm gap-1.5",
  md: "h-11 px-6 text-base gap-2",
  lg: "h-13 px-8 text-lg gap-2.5",
};

const variantClasses: Record<Variant, string> = {
  primary: "text-text",
  ghost: "text-muted border border-line hover:text-text hover:border-violet/40",
  outline: "text-violet-l border border-violet/40 hover:border-violet",
};

export function MagicButton({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className,
  disabled = false,
  type = "button",
  ariaLabel,
}: MagicButtonProps) {
  const elRef = useRef<HTMLElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const el = elRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const maxTilt = 10;
    const rx = (-dy / (rect.height / 2)) * maxTilt;
    const ry = (dx / (rect.width / 2)) * maxTilt;
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.setProperty("--mx", `${mx}%`);
    el.style.setProperty("--my", `${my}%`);
  }, []);

  const handleMouseLeave = useCallback(() => {
    const el = elRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
  }, []);

  const baseClasses = cn(
    "magic-btn relative inline-flex items-center justify-center rounded-xl font-display font-semibold tracking-tight select-none",
    "transition-opacity",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
    sizeClasses[size],
    variantClasses[variant],
    disabled && "opacity-40 pointer-events-none",
    className
  );

  const inner = (
    <>
      {variant === "primary" && (
        <>
          {/* spinning ring */}
          <span className="magic-btn__ring absolute inset-0 rounded-xl" aria-hidden="true" />
          {/* inset fill */}
          <span className="absolute rounded-[10px] bg-[#0c0618]" style={{ inset: "1.5px" }} aria-hidden="true" />
        </>
      )}
      {/* specular highlight */}
      <span className="magic-btn__spec absolute inset-0 rounded-xl pointer-events-none" aria-hidden="true" />
      <span className="relative z-10 flex items-center gap-[inherit]">{children}</span>
    </>
  );

  const sharedProps = {
    className: baseClasses,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    "aria-label": ariaLabel,
  };

  if (href) {
    return (
      <Link
        href={href}
        ref={elRef as React.Ref<HTMLAnchorElement>}
        {...sharedProps}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      ref={elRef as React.Ref<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={onClick}
      {...sharedProps}
    >
      {inner}
    </button>
  );
}
