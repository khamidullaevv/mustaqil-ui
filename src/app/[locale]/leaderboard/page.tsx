"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Flame, Crown, AlertCircle, Trophy } from "lucide-react";
import { useT } from "@/components/useT";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { StudyBackdrop } from "@/components/StudyBackdrop";
import { api } from "@/lib/api";

interface Row {
  rank: number;
  name: string;
  streak: number;
  points?: number;
  delta?: string;
}

const DEMO_ROWS: Row[] = [
  { rank: 1, name: "A. Karimova", points: 1240, streak: 12, delta: "+12" },
  { rank: 2, name: "B. Aliyev", points: 1180, streak: 9, delta: "+5" },
  { rank: 3, name: "C. Nazarov", points: 1120, streak: 7, delta: "+3" },
  { rank: 4, name: "D. Sultonov", points: 1050, streak: 5, delta: "+8" },
  { rank: 5, name: "E. Rahimova", points: 990, streak: 4, delta: "+2" },
];

function initials(name: string) {
  return name
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export default function LeaderboardPage() {
  const t = useT();
  const [rows, setRows] = useState<Row[]>([]);
  const [myRank, setMyRank] = useState<number | null>(null);
  const [live, setLive] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const res = await api.leaderboard();
        if (cancelled) return;
        if (res?.top?.length) {
          setRows(
            res.top.map((e) => ({
              rank: e.rank,
              name: e.username,
              streak: e.current_streak,
            }))
          );
          setMyRank(res.my_rank ?? null);
          setLive(true);
        } else {
          setRows(DEMO_ROWS);
          setLive(false);
        }
      } catch {
        if (!cancelled) {
          setRows(DEMO_ROWS);
          setLive(false);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const showPoints = rows.some((r) => typeof r.points === "number");

  return (
    <section className="relative z-10 min-h-screen overflow-x-clip">
      <StudyBackdrop />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("app.leaderboard")}
          title={t("leaderboard.title")}
          subtitle={t("leaderboard.subtitle")}
        />

        {!loading && !live && (
          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-accent/25 bg-accent/5 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>{t("leaderboard.demoNote")}</span>
          </div>
        )}

        {live && myRank != null && (
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-semibold text-accent">
            <Trophy className="h-3.5 w-3.5" />
            {t("leaderboard.yourRank")}: #{myRank}
          </div>
        )}

        <div className="mt-8">
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="h-16 animate-pulse rounded-2xl border border-border bg-card"
                />
              ))}
            </div>
          ) : rows.length === 0 ? (
            <div className="rounded-[24px] border border-border bg-card p-12 text-center">
              <Trophy className="mx-auto mb-3 h-8 w-8 text-muted-foreground/50" />
              <p className="text-sm text-muted-foreground">{t("leaderboard.noData")}</p>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden overflow-hidden rounded-[24px] border border-border bg-card shadow-sm md:block">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-border bg-background/60">
                      <th className="w-20 px-6 py-3 text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                        {t("leaderboard.rank")}
                      </th>
                      <th className="px-6 py-3 text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                        {t("leaderboard.learner")}
                      </th>
                      {showPoints && (
                        <th className="w-28 px-6 py-3 text-right text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                          {t("leaderboard.points")}
                        </th>
                      )}
                      <th className="w-28 px-6 py-3 text-right text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                        {t("leaderboard.streak")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, i) => {
                      const first = row.rank === 1;
                      return (
                        <motion.tr
                          key={`${row.rank}-${row.name}`}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.45, delay: i * 0.05 }}
                          className="group border-b border-border/50 last:border-0 hover:bg-accent/[0.03]"
                        >
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center gap-1 text-sm font-mono font-bold ${
                                first ? "text-accent" : "text-muted-foreground"
                              }`}
                            >
                              #{row.rank}
                              {first && <Crown className="h-4 w-4 text-accent" />}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                                  first
                                    ? "bg-accent text-accent-foreground"
                                    : "border border-border bg-background text-foreground"
                                }`}
                              >
                                {initials(row.name) || "?"}
                              </span>
                              <span
                                className={`truncate text-sm font-semibold ${
                                  first ? "text-accent" : "text-foreground"
                                }`}
                              >
                                {row.name}
                              </span>
                            </div>
                          </td>
                          {showPoints && (
                            <td className="px-6 py-4 text-right">
                              <span className="font-mono text-sm font-semibold text-foreground">
                                {row.points?.toLocaleString()}
                              </span>
                              {row.delta && (
                                <span className="ml-2 rounded-md bg-accent/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-accent">
                                  {row.delta}
                                </span>
                              )}
                            </td>
                          )}
                          <td className="px-6 py-4 text-right">
                            <span className="inline-flex items-center justify-end gap-1.5 font-mono text-sm text-muted-foreground">
                              <Flame className="h-4 w-4 text-accent" />
                              {row.streak}
                            </span>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile stacked cards */}
              <div className="space-y-2.5 md:hidden">
                {rows.map((row, i) => {
                  const first = row.rank === 1;
                  return (
                    <motion.div
                      key={`m-${row.rank}-${row.name}`}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: i * 0.04 }}
                      className={`flex items-center gap-3 rounded-2xl border p-3.5 ${
                        first
                          ? "border-accent/40 bg-accent/[0.06]"
                          : "border-border bg-card"
                      }`}
                    >
                      <span
                        className={`flex w-9 shrink-0 items-center gap-0.5 font-mono text-sm font-bold ${
                          first ? "text-accent" : "text-muted-foreground"
                        }`}
                      >
                        {row.rank}
                        {first && <Crown className="h-3.5 w-3.5" />}
                      </span>
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          first
                            ? "bg-accent text-accent-foreground"
                            : "border border-border bg-background text-foreground"
                        }`}
                      >
                        {initials(row.name) || "?"}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`truncate text-sm font-semibold ${
                            first ? "text-accent" : "text-foreground"
                          }`}
                        >
                          {row.name}
                        </p>
                        <div className="mt-0.5 flex items-center gap-3 text-[11px] text-muted-foreground">
                          {typeof row.points === "number" && (
                            <span className="font-mono">{row.points.toLocaleString()} pts</span>
                          )}
                          <span className="inline-flex items-center gap-1 font-mono">
                            <Flame className="h-3 w-3 text-accent" />
                            {row.streak}
                          </span>
                        </div>
                      </div>
                      {row.delta && (
                        <span className="shrink-0 rounded-md bg-accent/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-accent">
                          {row.delta}
                        </span>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
