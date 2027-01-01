"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useT } from "@/components/useT";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  { q: "faq.q1", a: "faq.a1" },
  { q: "faq.q2", a: "faq.a2" },
  { q: "faq.q3", a: "faq.a3" },
  { q: "faq.q4", a: "faq.a4" },
  { q: "faq.q5", a: "faq.a5" },
  { q: "faq.q6", a: "faq.a6" },
  { q: "faq.q7", a: "faq.a7" },
];

export function Faq() {
  const t = useT();
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpen((prev) => (prev === i ? null : i));
  };

  return (
    <section className="relative z-10 py-20 border-y border-border bg-background/70">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between mb-12">
          <div>
            <span className="inline-block px-2 py-0.5 rounded-full border border-border bg-card text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
              {t("app.faq")}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">{t("faq.title")}</h2>
          </div>
        </div>
        <div className="space-y-1">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="group border-b border-border last:border-0"
              >
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-6 py-4 text-left transition-colors"
                >
                  <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                    {t(f.q)}
                  </span>
                  <motion.div
                    className="w-4 h-4 flex items-center justify-center"
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    {isOpen ? <ChevronUp className="w-3 h-3 text-accent" /> : <ChevronDown className="w-3 h-3 text-muted-foreground" />}
                  </motion.div>
                </button>
                <AnimatePresence mode="wait">
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      className="px-6 py-4"
                    >
                      <div className="flex items-start gap-2">
                        <div className="mt-1 h-3 w-0.5 bg-accent flex-shrink-0" />
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {t(f.a)}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
