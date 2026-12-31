import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { locales, type Locale } from "@/i18n";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { StudyBackdrop } from "@/components/StudyBackdrop";

export default async function LeaderboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) {
    notFound();
  }
  const t = await getTranslations({ locale, namespace: "leaderboard" });
  const app = await getTranslations({ locale, namespace: "app" });

  const rows = [
    { rank: 1, name: "A. Karimova", pts: 1240, streak: 12 },
    { rank: 2, name: "B. Aliyev", pts: 1180, streak: 9 },
    { rank: 3, name: "C. Nazarov", pts: 1120, streak: 7 },
    { rank: 4, name: "D. Sultonov", pts: 1050, streak: 5 },
    { rank: 5, name: "E. Rahimova", pts: 990, streak: 4 },
  ];

  return (
    <section className="min-h-screen relative z-10 overflow-x-hidden">
      <StudyBackdrop />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={app("leaderboard")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <div className="mt-10 rounded-[24px] border border-border bg-card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-background/50">
                  <th className="px-6 py-3 text-[10px] font-mono font-bold uppercase text-muted-foreground w-16">{t("rank")}</th>
                  <th className="px-6 py-3 text-[10px] font-mono font-bold uppercase text-muted-foreground">{app("learner")}</th>
                  <th className="px-6 py-3 text-[10px] font-mono font-bold uppercase text-muted-foreground text-right w-24">{t("points")}</th>
                  <th className="px-6 py-3 text-[10px] font-mono font-bold uppercase text-muted-foreground text-right w-24">{t("streak")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.rank} className="border-b border-border/50 last:border-0">
                    <td className="px-6 py-4">
                      <span className="text-sm font-mono font-bold text-muted-foreground">#{row.rank}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold bg-background text-foreground border border-border">
                          {row.name.charAt(0)}
                        </div>
                        <span className="text-sm font-medium text-foreground">{row.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-mono text-foreground">{row.pts}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center gap-1 text-xs font-mono text-muted-foreground">
                        <span className="text-accent">🔥</span>
                        <span>{row.streak}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-6 text-xs text-muted-foreground text-center">
          {t("noData")}
        </p>
      </div>
    </section>
  );
}
