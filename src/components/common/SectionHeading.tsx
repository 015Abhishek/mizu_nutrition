import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  label,
  title,
  text,
  align = "left",
  tone = "dark",
  className,
}: {
  label: string;
  title: ReactNode;
  text?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className={cn("eyebrow", tone === "dark" ? "text-coral-deep" : "text-sun")}>{label}</p>
      <h2 className={cn("mt-4 text-h2 font-medium text-balance", tone === "dark" ? "text-forest" : "text-cream")}>
        {title}
      </h2>
      {text ? (
        <p className={cn("mt-5 text-lead", tone === "dark" ? "text-muted-foreground" : "text-cream/80")}>{text}</p>
      ) : null}
    </Reveal>
  );
}
