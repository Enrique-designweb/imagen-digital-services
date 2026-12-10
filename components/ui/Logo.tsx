import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <span className={cn("flex items-center gap-[10px]", className)}>
      <svg
        width="22"
        height="22"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <rect x="3.5" y="7.5" width="20" height="20" stroke="#7c3aed" strokeWidth="1.75" />
        <rect x="8.5" y="3.5" width="20" height="20" stroke="#06b6d4" strokeWidth="1.75" />
      </svg>
      <span className="font-display font-bold text-lg tracking-tight">
        <span className="text-text">imagen</span>
        <span className="text-violet-l">.digital</span>
      </span>
    </span>
  );
}
