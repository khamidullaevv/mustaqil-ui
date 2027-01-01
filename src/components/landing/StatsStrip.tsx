"use client";

import { motion } from "framer-motion";
import { useT } from "@/components/useT";
import { Reveal } from "@/components/Reveal";
import { BarChart3, BookOpen, Languages, CalendarCheck } from "lucide-react";

const FACTS = [
  { labelKey: "app.subjectCount", value: "6", Icon: BookOpen },
  { labelKey: "app.languageCount", value: "3", Icon: Languages },
  { labelKey: "app.taskADay", value: "1", Icon: CalendarCheck },
];

const WEEK = [60, 85, 70, 95, 55, 80, 90];

export function StatsStrip() {
  const t = useT();

  return (
    <section className="relative z-10 border-y border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {FACTS.map((f, i) => (
            <Reveal
              key={f.labelKey}
              delay={i * 0.06}
              className="flex items-center gap-3 rounded-2xl border border-border bg-background p-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-accent/5 text-accent">
                <f.Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="block text-xl font-bold leading-tight text-foreground">
                  {f.value}
                </span>
                <p className="truncate text-xs text-muted-foreground">{t(f.labelKey)}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-4 rounded-[24px] border border-border bg-background p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <BarChart3 className="h-4 w-4" />
            </span>
            <h3 className="text-sm font-bold text-foreground">{t("app.weeklyActivity")}</h3>
          </div>
          <div className="flex h-24 items-stretch gap-1.5 sm:gap-2.5" role="img" aria-label={t("app.weeklyActivity")}>
            {WEEK.map((v, i) => (
              <div key={i} className="flex h-full min-w-0 flex-1 items-end">
                <motion.div
                  className="w-full origin-bottom rounded-t-md bg-gradient-to-t from-accent/70 to-accent"
                  style={{ height: `${v}%` }}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
