import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { locales, type Locale } from "@/i18n";
import Link from "next/link";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { StudyBackdrop } from "@/components/StudyBackdrop";
import { api } from "@/lib/api";
import { MOCK_SUBJECTS } from "@/lib/mock-data";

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

  const items = [
    { title: "Mathematics", topics: "124 topics", questions: "1,840 questions", icon: "∑" },
    { title: "Physics", topics: "98 topics", questions: "1,120 questions", icon: "⚛" },
    { title: "Chemistry", topics: "86 topics", questions: "940 questions", icon: "⚗" },
    { title: "Biology", topics: "112 topics", questions: "1,300 questions", icon: "🌿" },
    { title: "English", topics: "74 topics", questions: "620 questions", icon: "A" },
    { title: "History", topics: "68 topics", questions: "780 questions", icon: "🏛" },
  ];

  return (
    <section className="min-h-screen relative z-10 overflow-x-hidden">
      <StudyBackdrop />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={app("subjects")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <Link
              key={item.title}
              href="/test"
              className="rounded-[24px] border border-border bg-card p-5 shadow-sm hover:border-accent hover:shadow-md transition-all"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-accent text-sm font-mono mb-3">
                {item.icon}
              </div>
              <h3 className="text-sm font-bold text-foreground">{item.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{item.topics}</p>
              <p className="mt-0.5 text-[10px] font-mono text-muted-foreground">{item.questions}</p>
              <div className="mt-4 flex items-center gap-1 text-xs">
                <span className="font-mono text-accent">→</span>
                <span className="text-muted-foreground">{t("start")}</span>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted-foreground text-center">
          {t("topics")} • {t("questions")}
        </p>
      </div>
    </section>
  );
}
