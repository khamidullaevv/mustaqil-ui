"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Flame, Target, BookCheck, AlertCircle, ArrowRight } from "lucide-react";
import { useT } from "@/components/useT";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { StudyBackdrop } from "@/components/StudyBackdrop";
import {
  api,
  getToken,
  type ProgressResponse,
  type TodayTask,
} from "@/lib/api";
import { MOCK_PROGRESS, MOCK_TODAY_TASK } from "@/lib/mock-data";
import { localeFromPathname, withLocale } from "@/lib/locale-path";

export default function DashboardPage() {
  const t = useT();
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);

  const [progress, setProgress] = useState<ProgressResponse | null>(null);
  const [task, setTask] = useState<TodayTask | null>(null);
  const [streak, setStreak] = useState(0);
  const [live, setLive] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const token = getToken();
      try {
        if (!token) throw new Error("no-token");
        const [prog, me, today] = await Promise.all([
          api.progress(token),
          api.me(token),
          api.todayTask(token).catch(() => null),
        ]);
        if (cancelled) return;
        setProgress(prog);
        setStreak(me.current_streak ?? 0);
        setTask(today);
        setLive(true);
      } catch {
        if (cancelled) return;
        // Graceful demo fallback so the page is never empty/broken.
        setProgress(MOCK_PROGRESS as ProgressResponse);
        setTask(MOCK_TODAY_TASK as unknown as TodayTask);
        setStreak(12);
        setLive(false);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const accuracyPct = progress ? Math.round(progress.overall_accuracy * 100) : 0;
  const subjects = progress?.subjects ?? [];

  const stats = [
    {
      label: t("app.totalScore"),
      value: `${accuracyPct}%`,
      sub: progress ? `${progress.total_correct}/${progress.total_attempts}` : undefined,
      Icon: Target,
      accent: false,
    },
    {
      label: t("app.subjectsDone"),
      value: String(subjects.length),
      Icon: BookCheck,
      accent: false,
    },
    {
      label: t("app.currentStreak"),
      value: String(streak),
      Icon: Flame,
      accent: true,
    },
  ];

  return (
    <section className="relative z-10 min-h-screen overflow-x-clip">
      <StudyBackdrop />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("app.dashboard")}
          title={t("dashboard.title")}
          subtitle={t("dashboard.subtitle")}
        />

        {!loading && !live && (
          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-accent/25 bg-accent/5 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>{t("app.backendUnavailable")}</span>
          </div>
        )}

        {loading ? (
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-28 animate-pulse rounded-[24px] border border-border bg-card" />
            ))}
          </div>
        ) : (
          <>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[24px] border border-border bg-card p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                      {s.label}
                    </p>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                        s.accent ? "bg-accent/10 text-accent" : "bg-accent/5 text-accent"
                      }`}
                    >
                      <s.Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <p className={`mt-2 text-3xl font-bold tracking-tight ${s.accent ? "text-accent" : "text-foreground"}`}>
                    {s.value}
                  </p>
                  {s.sub && <p className="mt-1 font-mono text-[11px] text-muted-foreground">{s.sub}</p>}
                </motion.div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              <div className="rounded-[24px] border border-border bg-card p-6 shadow-sm lg:col-span-2">
                <h3 className="mb-5 text-sm font-bold text-foreground">
                  {t("dashboard.recentActivity")}
                </h3>
                {subjects.length === 0 ? (
                  <p className="py-6 text-center text-xs text-muted-foreground">
                    {t("dashboard.noActivity")}
                  </p>
                ) : (
                  <div className="space-y-4">
                    {subjects.map((s, i) => {
                      const pct = Math.round(s.accuracy * 100);
                      return (
                        <div key={s.subject_id}>
                          <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                            <span className="truncate font-semibold text-foreground">
                              {s.subject_name}
                            </span>
                            <span className="shrink-0 font-mono text-muted-foreground">
                              {pct}%
                            </span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-border/70">
                            <motion.div
                              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-accent/70 to-accent"
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: pct / 100 }}
                              viewport={{ once: true, amount: 0.5 }}
                              transition={{ duration: 0.8, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                            />
                          </div>
                          <p className="mt-1 font-mono text-[10px] text-muted-foreground/80">
                            {s.correct_attempts}/{s.total_attempts} · {t("dashboard.accuracy")}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex flex-col rounded-[24px] border border-border bg-card p-6 shadow-sm">
                <h3 className="mb-4 text-sm font-bold text-foreground">{t("dashboard.nextTask")}</h3>
                {task?.question ? (
                  <div className="flex flex-1 flex-col">
                    <p className="line-clamp-4 text-sm leading-relaxed text-foreground">
                      {task.question.text}
                    </p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                      {task.question.subject_name}
                    </p>
                    <Link
                      href={withLocale(locale, "/test")}
                      className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      {t("dashboard.practice")}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
                    <p className="text-xs text-muted-foreground">{t("dashboard.noTasks")}</p>
                    <Link
                      href={withLocale(locale, "/test")}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      {t("dashboard.practice")}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
