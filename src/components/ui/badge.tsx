import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "brand" | "accent" | "danger";

const tones: Record<Tone, string> = {
  neutral: "bg-surface/90 text-foreground ring-1 ring-border backdrop-blur",
  brand: "bg-brand text-brand-foreground",
  accent: "bg-accent text-accent-foreground",
  danger: "bg-danger/10 text-danger ring-1 ring-danger/20",
};

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium tracking-tight",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
