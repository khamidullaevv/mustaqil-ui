import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { locales, type Locale } from "@/i18n";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { StudyBackdrop } from "@/components/StudyBackdrop";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) {
    notFound();
  }
  const t = await getTranslations({ locale, namespace: "dashboard" });
  const app = await getTranslations({ locale, namespace: "app" });

  return (
    <section className="min-h-screen relative z-10 overflow-x-hidden">
      <StudyBackdrop />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={app("subjects")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <div className="mt-10 grid md:grid-cols-3 gap-4">
          <div className="rounded-[24px] border border-border bg-card p-6 shadow-sm">
            <p className="text-xs font-mono uppercase text-muted-foreground">{app("totalScore")}</p>
            <p className="mt-1 text-2xl font-bold text-foreground">0</p>
          </div>
          <div className="rounded-[24px] border border-border bg-card p-6 shadow-sm">
            <p className="text-xs font-mono uppercase text-muted-foreground">{app("subjectsDone")}</p>
            <p className="mt-1 text-2xl font-bold text-foreground">0</p>
          </div>
          <div className="rounded-[24px] border border-border bg-card p-6 shadow-sm">
            <p className="text-xs font-mono uppercase text-muted-foreground">{app("currentStreak")}</p>
            <p className="mt-1 text-2xl font-bold text-accent">0</p>
          </div>
        </div>
        <div className="mt-8 grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-[24px] border border-border bg-card p-6 shadow-sm">
            <h3 className="text-sm font-bold text-foreground mb-4">{t("recentActivity")}</h3>
            <p className="text-xs text-muted-foreground">{t("noActivity")}</p>
          </div>
          <div className="rounded-[24px] border border-border bg-card p-6 shadow-sm">
            <h3 className="text-sm font-bold text-foreground mb-4">{t("nextTask")}</h3>
            <p className="text-xs text-muted-foreground">{t("noTasks")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
