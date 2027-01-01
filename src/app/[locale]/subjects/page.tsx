import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { locales, type Locale } from "@/i18n";
import Link from "next/link";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { StudyBackdrop } from "@/components/StudyBackdrop";
import { api, withFallback, getBackendStatus, type Subject } from "@/lib/api";
import { MOCK_SUBJECTS } from "@/lib/mock-data";
import { AlertCircle, ArrowRight } from "lucide-react";

const ICONS = ["∑", "⚛", "⚗", "🌿", "A", "🏛"];
const DEMO_QUESTION_COUNTS = [1840, 1120, 940, 1300, 620, 780];

export const instant = false;

export default async function SubjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) {
    notFound();
  }
  const t = await getTranslations({ locale, namespace: "subjects" });
  const app = await getTranslations({ locale, namespace: "app" });

  const subjects = await withFallback<Subject[]>(
    () => api.subjects(),
    MOCK_SUBJECTS.map((s) => ({
      id: s.id,
      name: s.name,
      slug: s.slug,
      topic_count: s.topic_count,
    }))
  );

  // Best-effort real question counts per subject (topics endpoint is public).
  const questionCounts: Record<string, number> = {};
  if (getBackendStatus() === true) {
    await Promise.all(
      subjects.map(async (s) => {
        try {
          const topics = await api.subjectTopics(s.slug);
          questionCounts[s.slug] = topics.reduce(
            (sum, topic) => sum + (topic.question_count || 0),
            0
          );
        } catch {
          questionCounts[s.slug] = 0;
        }
      })
    );
  }

  const isDemo = getBackendStatus() !== true;

  const items = subjects.map((s, i) => ({
    title: s.name,
    topics: s.topic_count,
    questions:
      getBackendStatus() === true
        ? questionCounts[s.slug] ?? 0
        : DEMO_QUESTION_COUNTS[i % DEMO_QUESTION_COUNTS.length],
    icon: ICONS[i % ICONS.length],
    href: `/${locale}/test`,
  }));

  return (
    <section className="relative z-10 min-h-screen overflow-x-clip">
      <StudyBackdrop />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={app("subjects")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        {isDemo && (
          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-accent/25 bg-accent/5 px-4 py-3 text-xs text-muted-foreground">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>{app("backendUnavailable")}</span>
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-[24px] border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_24px_60px_-28px_rgba(255,77,46,0.45)]"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-background text-lg text-accent transition-colors group-hover:border-accent/40">
                {item.icon}
              </div>
              <h3 className="text-sm font-bold text-foreground transition-colors group-hover:text-accent">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {item.topics} {t("topics")}
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-muted-foreground/80">
                {item.questions} {t("questions")}
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-accent">
                <span>{t("start")}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
