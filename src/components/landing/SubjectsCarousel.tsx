"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useT } from "@/components/useT";
import { ChevronLeft, ChevronRight } from "lucide-react";

const subjects = [
  { id: "math", title: "Mathematics", topics: "124 topics", questions: "1,840 questions" },
  { id: "physics", title: "Physics", topics: "98 topics", questions: "1,120 questions" },
  { id: "chemistry", title: "Chemistry", topics: "86 topics", questions: "940 questions" },
  { id: "biology", title: "Biology", topics: "112 topics", questions: "1,300 questions" },
  { id: "english", title: "English", topics: "74 topics", questions: "620 questions" },
  { id: "history", title: "History", topics: "68 topics", questions: "780 questions" },
];

export function SubjectsCarousel() {
  const t = useT();
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback((index: number) => {
    setActive(((index % subjects.length) + subjects.length) % subjects.length);
  }, []);

  const prev = useCallback(() => goTo(active - 1), [active, goTo]);
  const next = useCallback(() => goTo(active + 1), [active, goTo]);

  // Throttled wheel handling on the carousel container
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let last = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) < Math.abs(e.deltaY)) return; // only horizontal-ish? we use vertical wheel to switch
      const now = Date.now();
      if (now - last < 250) return;
      last = now;
      if (e.deltaY > 0) next();
      else prev();
      e.preventDefault();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [next, prev]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  return (
    <section
      className="relative z-10 py-20 overflow-x-hidden"
      ref={containerRef}
      onWheel={undefined}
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
                  <p className="mt-1 text-xs text-muted-foreground">{s.topics}</p>
                  <p className="mt-0.5 text-[10px] font-mono text-muted-foreground">{s.questions}</p>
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
