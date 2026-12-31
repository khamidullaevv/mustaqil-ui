"use client";

import { motion } from "framer-motion";
import { useT } from "@/components/useT";
import { Reveal } from "@/components/Reveal";
import { BarChart3 } from "lucide-react";

const FACTS = [
  { labelKey: "app.subjectCount", value: "6" },
  { labelKey: "app.languageCount", value: "3" },
  { labelKey: "app.taskADay", value: "1" },
];

export function StatsStrip() {
  const t = useT();

  return (
    <section className="relative z-10 border-y border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-center lg:justify-between">
          <div className="hidden lg:flex-1 lg:grid lg:grid-cols-2 lg:gap-4">
            {FACTS.map((f, i) => (
              <Reveal key={f.labelKey} delay={i * 0.06} className="flex items-center gap-3 rounded-xl border border-border bg-background p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-accent/5 text-accent">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xl font-bold text-foreground">
                    {f.value}
                  </span>
                  <p className="text-xs text-muted-foreground">{t(f.labelKey)}</p>
                </div>
                {i < FACTS.length - 1 && <div className="h-5 w-px bg-border mx-2" />}
              </Reveal>
            ))}
          </div>
          <div className="lg:hidden w-full">
            {FACTS.map((f, i) => (
              <Reveal key={f.labelKey} delay={i * 0.06} className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg border border-border bg-background">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  <p className="text-xs text-muted-foreground leading-none">{t(f.labelKey)}</p>
                </div>
                <span className="text-sm font-bold text-foreground">
                  {f.value}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-8 lg:mt-0">
          <Reveal delay={0.2} className="rounded-[24px] border border-border bg-background p-6">
            <div className="flex items-center gap-3 mb-3">
              <BarChart3 className="w-4 h-4 text-muted-foreground" />
              <h3 className="text-sm font-bold text-foreground">{t("app.weeklyActivity")}</h3>
            </div>
            <div className="h-12 w-full flex items-end gap-2 overflow-hidden">
              {[60, 85, 70, 95, 55, 80, 90].map((v, i) => (
                <motion.div
                  key={i}
                  className="flex-1 bg-accent rounded-sm"
                  initial={{ height: 0 }}
                  animate={{ height: `${v}%` }}
                  transition={{ delay: i * 0.06, duration: 0.6 }}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
