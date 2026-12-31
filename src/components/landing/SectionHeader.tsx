"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({ eyebrow, title, subtitle, className }: SectionHeaderProps) {
  return (
    <div className={["flex flex-col gap-1", className].filter(Boolean).join(" ")}>
      {eyebrow && (
        <Reveal delay={0} className="inline-block">
          <span className="px-2 py-0.5 rounded-full border border-border bg-card text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.06}>
        <motion.h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">{title}</motion.h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.12}>
          <motion.p className="mt-1 text-muted-foreground text-sm md:text-base">{subtitle}</motion.p>
        </Reveal>
      )}
    </div>
  );
}
