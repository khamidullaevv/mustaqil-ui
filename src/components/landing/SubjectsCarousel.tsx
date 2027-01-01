"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useT } from "@/components/useT";
import { ChevronLeft, ChevronRight } from "lucide-react";

const subjects = [
  { id: "math", title: "Mathematics", topics: 124, questions: 1840 },
  { id: "physics", title: "Physics", topics: 98, questions: 1120 },
  { id: "chemistry", title: "Chemistry", topics: 86, questions: 940 },
  { id: "biology", title: "Biology", topics: 112, questions: 1300 },
  { id: "english", title: "English", topics: 74, questions: 620 },
  { id: "history", title: "History", topics: 68, questions: 780 },
];

export function SubjectsCarousel() {
  const t = useT();
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const wheelLockRef = useRef(0);

  // Stable controls (functional via ref) so listeners attach once.
  const goTo = useCallback((index: number) => {
    const nextIndex = ((index % subjects.length) + subjects.length) % subjects.length;
    activeRef.current = nextIndex;
    setActive(nextIndex);
  }, []);

  const prev = useCallback(() => goTo(activeRef.current - 1), [goTo]);
  const next = useCallback(() => goTo(activeRef.current + 1), [goTo]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      // Take over horizontal-dominant gestures only; let vertical page scroll pass.
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      const now = Date.now();
      if (now - wheelLockRef.current < 280) return;
      wheelLockRef.current = now;
      if (e.deltaX > 0) next();
      else prev();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [next, prev]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable) return;
      if (document.querySelector('[role="dialog"]')) return;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.9 && rect.bottom > window.innerHeight * 0.1;
      if (!inView) return;
      e.preventDefault();
      if (e.key === "ArrowLeft") prev();
      else next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  return (
    <section
      className="relative z-10 py-20 overflow-x-hidden"
      ref={containerRef}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between mb-10">
          <div>
            <span className="inline-block px-2 py-0.5 rounded-full border border-border bg-card text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
              {t("app.subjects")}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">{t("subjectsCarousel.title")}</h2>
            <p className="mt-1 text-xs text-muted-foreground">{t("subjectsCarousel.subtitle")}</p>
          </div>
        </div>
        <div className="relative">
          <button
            onClick={prev}
            aria-label="Previous subject"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent transition-colors hidden sm:block"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={next}
            aria-label="Next subject"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent transition-colors hidden sm:block"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <div className="relative overflow-hidden">
            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(${-active * 100}%)` }}>
              {subjects.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={false}
                  animate={{
                    scale: i === active ? 1 : 0.88,
                    opacity: i === active ? 1 : 0.55,
                    filter: i === active ? "none" : "grayscale(40%)",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="shrink-0 w-[90%] sm:w-[85%] lg:w-[72%] flex flex-col items-center justify-center p-8 rounded-[32px] border border-border bg-card text-center shadow-sm"
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-full border ${i === active ? "border-accent bg-accent text-accent-foreground" : "border-border bg-background text-muted-foreground"} mb-5`}>
                    <span className="text-[11px] font-mono font-bold">{i + 1}</span>
                  </div>
                  <h3 className={`text-base font-bold ${i === active ? "text-foreground" : "text-muted-foreground"}`}>{s.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {s.topics} {t("subjectsCarousel.topics")}
                  </p>
                  <p className="mt-0.5 text-[10px] font-mono text-muted-foreground">
                    {s.questions} {t("subjectsCarousel.questions")}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-6">
            {subjects.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-1.5 w-1.5 rounded-full transition-all ${
                  i === active ? "bg-accent w-4" : "bg-border hover:bg-muted-foreground"
                }`}
                aria-label={`Subject ${i + 1}`}
                aria-pressed={i === active}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
