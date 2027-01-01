"use client";

import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { useT } from "@/components/useT";
import { Flame, ArrowRight } from "lucide-react";

const rows = [
  { rank: 1, name: "A. Karimova", pts: 1240, streak: 12, crown: true, delta: "+12" },
  { rank: 2, name: "B. Aliyev", pts: 1180, streak: 9, crown: false, delta: "+5" },
  { rank: 3, name: "C. Nazarov", pts: 1120, streak: 7, crown: false, delta: "+3" },
  { rank: 4, name: "D. Sultonov", pts: 1050, streak: 5, crown: false, delta: "+8" },
  { rank: 5, name: "E. Rahimova", pts: 990, streak: 4, crown: false, delta: "+2" },
];

function LeaderboardRow({ row, index }: { row: (typeof rows)[number]; index: number }) {
  const ref = useRef<HTMLTableRowElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const isFirst = row.rank === 1;

  const avatarClasses = isFirst
    ? "bg-accent text-accent-foreground"
    : "bg-background text-foreground border border-border";
  const nameClasses = isFirst ? "text-accent" : "text-foreground";
  const rankClasses = isFirst ? "text-accent" : "text-muted-foreground";

  return (
    <motion.tr
      ref={ref}
      className="border-b border-border/50 last:border-0 group"
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: prefersReducedMotion ? 0 : index * 0.06 }}
      style={{ transform: isFirst ? "scale(1.02)" : undefined }}
    >
      <td className="px-6 py-4">
        <span className={`text-sm font-mono font-bold ${rankClasses}`}>
          #{row.rank}
        </span>
        {isFirst && <span className="ml-1 text-yellow-400">👑</span>}
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <div className={`h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold ${avatarClasses}`}>
            {row.name.charAt(0)}
          </div>
          <span className={`text-sm font-medium ${nameClasses}`}>
            {row.name}
          </span>
        </div>
      </td>
      <td className="px-6 py-4 text-right">
        <span className="text-sm font-mono text-foreground">{row.pts}</span>
        <span className="ml-1 text-[10px] font-mono bg-accent/10 text-accent px-1.5 py-0.5 rounded">{row.delta}</span>
      </td>
      <td className="px-6 py-4 text-right">
        <div className="flex items-center gap-1 text-xs font-mono text-muted-foreground">
          <Flame className="w-3 h-3 text-accent" />
          <span>{row.streak}</span>
        </div>
      </td>
    </motion.tr>
  );
}

export function LeaderboardPreview() {
  const t = useT();

  return (
    <section className="relative z-10 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between mb-10">
          <div>
            <span className="inline-block px-2 py-0.5 rounded-full border border-border bg-card text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
              {t("app.leaderboard")}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">{t("leaderboardPreview.title")}</h2>
            <p className="mt-1 text-xs text-muted-foreground">{t("leaderboardPreview.subtitle")}</p>
          </div>
          <Link href="/leaderboard" className="text-sm font-medium text-accent hover:underline">
            {t("leaderboardPreview.viewLeaderboard")} <ArrowRight className="w-3 h-3 inline ml-1" />
          </Link>
        </div>
        <div className="rounded-[24px] border border-border bg-card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-background/50">
                <th className="px-6 py-3 text-[10px] font-mono font-bold uppercase text-muted-foreground w-16">{t("leaderboardPreview.rank")}</th>
                <th className="px-6 py-3 text-[10px] font-mono font-bold uppercase text-muted-foreground">{t("app.learner")}</th>
                <th className="px-6 py-3 text-[10px] font-mono font-bold uppercase text-muted-foreground text-right w-24">{t("leaderboardPreview.points")}</th>
                <th className="px-6 py-3 text-[10px] font-mono font-bold uppercase text-muted-foreground text-right w-24">{t("leaderboardPreview.streak")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <LeaderboardRow key={row.rank} row={row} index={i} />
              ))}
            </tbody>
          </table>
          </div>
        </div>
        <p className="mt-6 text-xs text-muted-foreground text-center hidden md:block">
          {t("app.learner")} • {t("leaderboardPreview.points")} • {t("leaderboardPreview.streak")}
        </p>
      </div>
    </section>
  );
}
