import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionHeading({
  label,
  title,
  text,
  align = "left",
  tone = "dark",
  className,
}: {
  label?: string;
  title: ReactNode;
  text?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {label ? (
        <p className={cn("eyebrow", tone === "dark" ? "text-muted-foreground" : "text-cream/70")}>{label}</p>
      ) : null}
      <h2 className={cn(label ? "mt-3" : "", "text-h2 font-medium text-balance", tone === "dark" ? "text-forest" : "text-cream")}>
        {title}
      </h2>
      {text ? (
        <p className={cn("mt-4 text-lead", tone === "dark" ? "text-muted-foreground" : "text-cream/80")}>{text}</p>
      ) : null}
    </div>
  );
}
