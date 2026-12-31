import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { locales, type Locale } from "@/i18n";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { StudyBackdrop } from "@/components/StudyBackdrop";

export default async function ProgressPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) {
    notFound();
  }
  const t = await getTranslations({ locale, namespace: "progress" });
  const app = await getTranslations({ locale, namespace: "app" });

  return (
    <section className="min-h-screen relative z-10 overflow-x-hidden">
      <StudyBackdrop />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={app("progress")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <div className="mt-10 rounded-[24px] border border-border bg-card p-8 shadow-sm">
          <p className="text-xs text-muted-foreground text-center">{t("noData")}</p>
          <p className="mt-2 text-xs text-muted-foreground text-center">{t("startPracticing")}</p>
        </div>
      </div>
    </section>
  );
}
