"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { AlertCircle, TrendingUp, ArrowRight } from "lucide-react";
import { useT } from "@/components/useT";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { StudyBackdrop } from "@/components/StudyBackdrop";
import { api, getToken, type ProgressResponse } from "@/lib/api";
import { MOCK_PROGRESS } from "@/lib/mock-data";
import { localeFromPathname, withLocale } from "@/lib/locale-path";

export default function ProgressPage() {
  const t = useT();
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);

  const [progress, setProgress] = useState<ProgressResponse | null>(null);
  const [live, setLive] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const token = getToken();
        if (!token) throw new Error("no-token");
        const data = await api.progress(token);
        if (cancelled) return;
        setProgress(data);
        setLive(true);
      } catch {
        if (cancelled) return;
        setProgress(MOCK_PROGRESS as ProgressResponse);
        setLive(false);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const subjects = progress?.subjects ?? [];
  const accuracy = progress ? Math.round(progress.overall_accuracy * 100) : 0;
  const isEmpty = live && (progress?.total_attempts ?? 0) === 0;

  return (
    <section className="relative z-10 min-h-screen overflow-x-clip">
      <StudyBackdrop />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("app.progress")}
          title={t("progress.title")}
          subtitle={t("progress.subtitle")}
        />

        {!loading && !live && (
          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-accent/25 bg-accent/5 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>{t("app.backendUnavailable")}</span>
          </div>
        )}

        {loading ? (
          <div className="mt-10 space-y-4">
            <div className="h-40 animate-pulse rounded-[24px] border border-border bg-card" />
            <div className="h-64 animate-pulse rounded-[24px] border border-border bg-card" />
          </div>
        ) : isEmpty ? (
          <div className="mt-10 rounded-[24px] border border-border bg-card p-12 text-center shadow-sm">
            <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <TrendingUp className="h-7 w-7" />
            </span>
            <p className="text-sm font-semibold text-foreground">{t("progress.noData")}</p>
            <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-muted-foreground">
              {t("progress.startPracticing")}
            </p>
            <Link
              href={withLocale(locale, "/test")}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {t("dashboard.practice")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-6 rounded-[24px] border border-border bg-card p-8 shadow-sm sm:flex-row sm:justify-between"
            >
              <div>
                <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                  {t("dashboard.accuracy")}
                </p>
                <p className="mt-1 text-5xl font-bold tracking-tight text-accent">{accuracy}%</p>
              </div>
              <div className="flex gap-8 text-center">
                <div>
                  <p className="text-2xl font-bold text-foreground">{progress?.total_attempts ?? 0}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{t("dashboard.questionsAnswered")}</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{progress?.total_correct ?? 0}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{t("productPreview.correct")}</p>
                </div>
              </div>
            </motion.div>

            <div className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
              <h3 className="mb-6 text-sm font-bold text-foreground">{t("dashboard.recentActivity")}</h3>
              <div className="space-y-5">
                {subjects.map((s, i) => {
                  const pct = Math.round(s.accuracy * 100);
                  return (
                    <div key={s.subject_id}>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="truncate text-sm font-semibold text-foreground">
                          {s.subject_name}
                        </span>
                        <span className="shrink-0 font-mono text-xs font-bold text-accent">{pct}%</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-border/70">
                        <motion.div
                          className="h-full w-full origin-left rounded-full bg-gradient-to-r from-accent/60 to-accent"
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: pct / 100 }}
                          viewport={{ once: true, amount: 0.6 }}
                          transition={{ duration: 0.9, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                      {s.weak_topics?.length > 0 && (
                        <p className="mt-1.5 truncate text-[11px] text-muted-foreground">
                          {s.weak_topics.join(" · ")}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
