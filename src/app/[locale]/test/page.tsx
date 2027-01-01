"use client";

import { useState } from "react";
import { useT } from "@/components/useT";
import { useRouter, usePathname } from "next/navigation";

import { useAppToast } from "@/components/ui/Toaster";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { StudyBackdrop } from "@/components/StudyBackdrop";
import { Check, ArrowRight, AlertCircle } from "lucide-react";
import { localeFromPathname, withLocale } from "@/lib/locale-path";

const QUESTIONS = [
  {
    q: "test.q1",
    options: ["test.q1o1", "test.q1o2", "test.q1o3", "test.q1o4"],
    answer: 0,
  },
  {
    q: "test.q2",
    options: ["test.q2o1", "test.q2o2", "test.q2o3", "test.q2o4"],
    answer: 2,
  },
  {
    q: "test.q3",
    options: ["test.q3o1", "test.q3o2", "test.q3o3", "test.q3o4"],
    answer: 1,
  },
];

export default function TestPage() {
  const t = useT();
  const router = useRouter();
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const toast = useAppToast();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showCorrect, setShowCorrect] = useState(false);

  const current = QUESTIONS[index];
  const isLast = index === QUESTIONS.length - 1;

  const handleSelect = (i: number) => {
    if (answered || !current) return;
    setSelected(i);
    setAnswered(true);
    if (i === current.answer) {
      setScore((s) => s + 1);
      setShowCorrect(true);
      toast.success(t("test.correct"));
    } else {
      setShowCorrect(false);
      toast.error(t("test.incorrect"));
    }
  };

  const handleNext = () => {
    if (!answered) return;
    if (isLast) {
      router.push(withLocale(locale, "/dashboard"));
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setAnswered(false);
      setShowCorrect(false);
    }
  };

  return (
    <section className="min-h-screen relative z-10 overflow-x-clip">
      <StudyBackdrop />
      <div className="relative z-10 mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("app.test")}
          title={t("test.title")}
          subtitle={t("test.subtitle")}
        />
        <div className="mt-10 rounded-[24px] border border-border bg-card p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <span className="text-[10px] font-mono uppercase text-muted-foreground">
              {t("test.question")} {index + 1} {t("test.of")} {QUESTIONS.length}
            </span>
            <span className="text-xs font-mono text-muted-foreground">
              {t("test.score")}: {score}
            </span>
          </div>
          <div className="mb-6 h-1 w-full overflow-hidden rounded-full bg-border">
            <div
              className="h-full w-full origin-left rounded-full bg-accent transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${(index + 1) / QUESTIONS.length})` }}
            />
          </div>

          {answered ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 rounded-xl border border-accent/20 bg-accent/5">
                {showCorrect ? (
                  <div className="flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-accent" />
                  </div>
                ) : (
                  <div className="flex-shrink-0 mt-0.5">
                    <AlertCircle className="w-4 h-4 text-red-500" />
                  </div>
                )}
                <div>
                  <p className={`text-sm font-medium ${showCorrect ? "text-accent" : "text-red-600"}`}>
                    {showCorrect ? t("test.correct") : t("test.incorrect")}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{t("test.explanation")}</p>
                </div>
              </div>
              <Button
                variant="accent"
                onClick={handleNext}
                className="w-full"
              >
                {isLast ? t("test.finish") : t("test.next")}
                <ArrowRight className="w-3 h-3 inline ml-1" />
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-foreground">{t(current.q)}</h3>
              <div className="grid gap-2">
                {current.options.map((optKey, i) => (
                  <button
                    key={optKey}
                    disabled={answered}
                    onClick={() => handleSelect(i)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-sm text-left transition-colors ${
                      answered
                        ? i === current.answer
                          ? "border-accent bg-accent/5 text-accent"
                          : i === selected
                            ? "border-red-500/40 bg-red-500/5 text-red-600"
                            : "border-border/50 text-muted-foreground"
                        : "border-border bg-background text-foreground hover:bg-muted-foreground/5"
                    }`}
                  >
                    <span>{t(optKey)}</span>
                    {answered && i === current.answer && <Check className="w-4 h-4" />}
                    {answered && i === selected && i !== current.answer && <ArrowRight className="w-4 h-4 text-red-500" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {index === QUESTIONS.length - 1 && answered && (
          <div className="mt-8 text-center">
            <h3 className="text-xl font-bold text-foreground">{t("test.testComplete")}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("test.score")} {score} / {QUESTIONS.length}
            </p>
            <Button
              variant="outline"
              onClick={() => router.push(withLocale(locale, "/dashboard"))}
              className="mt-4 w-full sm:w-auto"
            >
              {t("app.back")}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
