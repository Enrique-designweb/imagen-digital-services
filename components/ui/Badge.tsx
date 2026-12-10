import { cn } from "@/lib/utils";

type Tone = "violet" | "cyan" | "green" | "dim";

interface BadgeProps {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}

const toneClasses: Record<Tone, string> = {
  violet: "bg-violet/10 text-violet-l border-violet/20",
  cyan: "bg-cyan/10 text-cyan-l border-cyan/20",
  green: "bg-green/10 text-green border-green/20",
  dim: "bg-surface text-muted border-line",
};

export function Badge({ children, tone = "violet", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-semibold uppercase tracking-widest font-mono",
        toneClasses[tone],
        className
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          tone === "violet" && "bg-violet-l",
          tone === "cyan" && "bg-cyan-l",
          tone === "green" && "bg-green",
          tone === "dim" && "bg-dim"
        )}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}
