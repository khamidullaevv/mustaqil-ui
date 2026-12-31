"use client";

import { useT } from "@/components/useT";
import { Reveal } from "@/components/Reveal";
import { Users, Trophy, GraduationCap, BookOpen } from "lucide-react";

const stats = [
  { labelKey: "stats.registeredStudents", value: "42,000+", icon: <Users className="w-5 h-5" /> },
  { labelKey: "stats.examsPassed", value: "180,000+", icon: <Trophy className="w-5 h-5" /> },
  { labelKey: "stats.averageScore", value: "87", icon: <GraduationCap className="w-5 h-5" /> },
  { labelKey: "stats.subjectsCovered", value: "6", icon: <BookOpen className="w-5 h-5" /> },
];

export function StatsStrip() {
  const t = useT();

  return (
    <section className="relative z-10 border-y border-border bg-card/50 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-center lg:justify-between">
          <div className="hidden lg:flex-1 lg:grid lg:grid-cols-2 lg:gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.labelKey} delay={i * 0.06} className="flex items-center gap-3 rounded-xl border border-border bg-background p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-accent/5 text-accent">
                  {s.icon}
                </div>
                <div>
                <span className="text-xl font-bold text-foreground">
                  {s.value}
                </span>
                  <p className="text-xs text-muted-foreground">{t(s.labelKey)}</p>
                </div>
                {i < stats.length - 1 && <div className="h-5 w-px bg-border mx-2" />}
              </Reveal>
            ))}
          </div>
          <div className="lg:hidden w-full">
            {stats.map((s, i) => (
              <Reveal key={s.labelKey} delay={i * 0.06} className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg border border-border bg-background">
                <div className="flex items-center gap-2">
                  {s.icon}
                  <p className="text-xs text-muted-foreground leading-none">{t(s.labelKey)}</p>
                </div>
                <span className="text-sm font-bold text-foreground">
                  {s.value}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
