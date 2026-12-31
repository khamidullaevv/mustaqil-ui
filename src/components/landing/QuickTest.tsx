"use client";

import { useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useT } from "@/components/useT";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/Reveal";

const SUBJECTS = [
  { id: "math", title: "Mathematics", icon: <div className="w-6 h-6 rounded-lg bg-accent/10 flex items-center justify-center text-accent text-sm">∑</div> },
  { id: "physics", title: "Physics", icon: <div className="w-6 h-6 rounded-lg bg-accent/10 flex items-center justify-center text-accent text-sm">⚛</div> },
  { id: "chemistry", title: "Chemistry", icon: <div className="w-6 h-6 rounded-lg bg-accent/10 flex items-center justify-center text-accent text-sm">⚗</div> },
  { id: "biology", title: "Biology", icon: <div className="w-6 h-6 rounded-lg bg-accent/10 flex items-center justify-center text-accent text-sm">🌿</div> },
  { id: "english", title: "English", icon: <div className="w-6 h-6 rounded-lg bg-accent/10 flex items-center justify-center text-accent text-sm">A</div> },
  { id: "history", title: "History", icon: <div className="w-6 h-6 rounded-lg bg-accent/10 flex items-center justify-center text-accent text-sm">🏛</div> },
];

const QUESTIONS: Record<string, { q: string; options: string[]; answer: number }[]> = {
  math: [
    { q: "2 + 2 × 2 =", options: ["6", "8", "4", "10"], answer: 0 },
    { q: "√144 =", options: ["12", "14", "10", "16"], answer: 0 },
    { q: "15% of 200 =", options: ["20", "30", "40", "50"], answer: 1 },
  ],
  physics: [
    { q: "Speed of light ≈", options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "1,000 km/s"], answer: 0 },
    { q: "Unit of force is", options: ["Newton", "Joule", "Watt", "Pascal"], answer: 0 },
    { q: "Gravity on Earth ≈", options: ["9.8 m/s²", "10 m/s²", "9.81 m/s²", "9 m/s²"], answer: 0 },
  ],
  chemistry: [
    { q: "H₂O is", options: ["Water", "Oxygen", "Hydrogen", "Salt"], answer: 0 },
    { q: "Atomic number of Carbon", options: ["6", "12", "14", "8"], answer: 0 },
    { q: "pH of pure water", options: ["7", "0", "14", "1"], answer: 0 },
  ],
  biology: [
    { q: "Powerhouse of cell", options: ["Mitochondria", "Nucleus", "Ribosome", "Chloroplast"], answer: 0 },
    { q: "Humans have how many chromosomes?", options: ["46", "23", "48", "22"], answer: 0 },
    { q: "Photosynthesis occurs in", options: ["Chloroplasts", "Mitochondria", "Nucleus", "Cytoplasm"], answer: 0 },
  ],
  english: [
    { q: "Opposite of 'hot'", options: ["Cold", "Warm", "Boiling", "Heat"], answer: 0 },
    { q: "She ___ to school", options: ["goes", "go", "going", "gone"], answer: 0 },
    { q: "Plural of 'child'", options: ["Children", "Childs", "Child", "Childeren"], answer: 0 },
  ],
  history: [
    { q: "First President of Uzbekistan", options: ["Islam Karimov", "Shavkat Mirziyoyev", "Taimur", "Bobur"], answer: 0 },
    { q: "Independence year of Uzbekistan", options: ["1991", "1992", "1990", "1989"], answer: 0 },
    { q: "Capital of Uzbekistan", options: ["Tashkent", "Samarkand", "Bukhara", "Khiva"], answer: 0 },
  ],
};

export function QuickTest() {
  const t = useT();
  const [stage, setStage] = useState<"subject" | "question" | "result">("subject");
  const [subject, setSubject] = useState<string | null>(null);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const questions = QUESTIONS[subject || "math"] || [];
  const current = questions[qIndex];
  const isLast = qIndex === questions.length - 1;

  const handleSelect = useCallback(
    (idx: number) => {
      if (answered || !current) return;
      setSelected(idx);
      setAnswered(true);
      if (idx === current.answer) setScore((s) => s + 1);
    },
    [answered, current]
  );

  const handleNext = useCallback(() => {
    if (!answered) return;
    if (isLast) {
      setStage("result");
    } else {
      setQIndex((i) => i + 1);
      setSelected(null);
      setAnswered(false);
    }
  }, [answered, isLast]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (stage !== "question") return;
      if (e.key >= "1" && e.key <= "4") {
        handleSelect(Number(e.key) - 1);
      }
      if (e.key === "Enter" && answered) {
        handleNext();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [stage, answered, handleSelect, handleNext]);

  const restart = () => {
    setStage("subject");
    setSubject(null);
    setQIndex(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
  };

  return (
    <section className="relative z-10 flex-1" aria-live="polite">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 order-first lg:order-last">
            <Reveal className="relative rounded-[24px] border border-border bg-card p-6 shadow-sm">
              <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold tracking-tight text-foreground">{t("quickTest.title")}</h3>
                <p className="text-[10px] font-mono uppercase text-muted-foreground">{t("quickTest.keyboard")}</p>
              </div>

              <AnimatePresence mode="wait">
                {stage === "subject" && (
                  <motion.div
                    key="subject"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="space-y-3"
                  >
                    <p className="text-xs font-medium text-muted-foreground">{t("quickTest.chooseSubject")}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {SUBJECTS.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => {
                            setSubject(s.id);
                            setStage("question");
                          }}
                          className="flex flex-col items-center justify-center gap-2 p-3 min-w-0 rounded-xl border border-border bg-background text-sm font-medium text-foreground transition-all hover:border-accent hover:text-accent hover:shadow-sm"
                        >
                          {s.icon}
                          <span className="leading-tight break-words">{s.title}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {stage === "question" && current && (
                  <motion.div
                    key="question"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono uppercase text-muted-foreground">
                        {t("quickTest.question", { current: qIndex + 1 })}
                      </span>
                      <div className="h-1 w-full rounded-full bg-border overflow-hidden">
                        <div className="h-full bg-accent rounded-full" style={{ width: `${((qIndex + 1) / 3) * 100}%` }} />
                      </div>
                    </div>
                    <p className="text-sm font-medium text-foreground leading-snug">{current.q}</p>
                    <div className="grid gap-2">
                      {current.options.map((opt, i) => {
                        const isCorrect = i === current.answer;
                        const isSelected = selected === i;
                        let cls =
                          "flex items-center justify-between p-3 min-w-0 rounded-xl border text-sm text-foreground transition-colors";
                        if (answered) {
                          if (isCorrect) cls += " border-accent bg-accent/5 text-accent";
                          else if (isSelected) cls += " border-red-500/40 bg-red-500/5 text-red-600";
                          else cls += " border-border/50 text-muted-foreground";
                        } else if (isSelected) {
                          cls += " border-accent bg-accent/5 text-accent";
                        }
                        return (
                          <button
                            key={i}
                            disabled={answered}
                            onClick={() => handleSelect(i)}
                            className={cls}
                            aria-pressed={isSelected || undefined}
                          >
                            <span className="flex-1 text-left break-words">{opt}</span>
                            {answered && isCorrect && <Check className="w-4 h-4" />}
                            {answered && isSelected && !isCorrect && <ArrowRight className="w-4 h-4" />}
                          </button>
                        );
                      })}
                    </div>
                    {showAnswerBlock(answered, selected, current, t)}
                    {answered && (
                      <p className="text-[10px] font-mono uppercase text-muted-foreground text-right">
                        {t("quickTest.keyboard")}
                      </p>
                    )}
                  </motion.div>
                )}

                {stage === "result" && (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, y: 12, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="text-center space-y-4"
                  >
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <span className="text-4xl font-bold text-accent">{score}</span>
                      <span className="text-sm font-medium text-muted-foreground">{t("quickTest.scoreLabel")}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{t("quickTest.of", { count: 3 })}</p>
                    <div className="flex flex-col gap-2">
                      <Link href="/register" className="text-sm font-medium text-accent hover:underline">
                        {t("quickTest.registerLink")}
                      </Link>
                      <Button variant="accent" size="sm" className="w-full" onClick={restart}>
                        {t("quickTest.goToTest")}
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function showAnswerBlock(
  answered: boolean,
  selected: number | null,
  current: { q: string; options: string[]; answer: number } | undefined,
  t: (key: string, opts?: Record<string, string | number>) => string
) {
  if (!answered || !current) return null;
  return (
    <p className="mt-2 text-xs text-muted-foreground">
      {selected === current.answer ? t("productPreview.correct") : t("productPreview.incorrect")}
    </p>
  );
}
