"use client";

import { motion } from "framer-motion";
import { useT } from "@/components/useT";
import { ArrowRight } from "lucide-react";

const subjects = [
  { num: "01", title: "Mathematics", topics: 124, color: "bg-blue-50 text-blue-600 border-blue-100" },
  { num: "02", title: "Physics", topics: 98, color: "bg-indigo-50 text-indigo-600 border-indigo-100" },
  { num: "03", title: "Chemistry", topics: 86, color: "bg-emerald-50 text-emerald-600 border-emerald-100" },
  { num: "04", title: "Biology", topics: 112, color: "bg-green-50 text-green-600 border-green-100" },
  { num: "05", title: "English", topics: 74, color: "bg-purple-50 text-purple-600 border-purple-100" },
  { num: "06", title: "History", topics: 68, color: "bg-orange-50 text-orange-600 border-orange-100" },
];

export function SubjectsGrid() {
  const t = useT();

  return (
    <section className="relative z-10 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between mb-12">
          <div>
            <span className="inline-block px-2 py-0.5 rounded-full border border-border bg-card text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
              {t("app.subjects")}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">{t("subjectsGrid.title")}</h2>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {subjects.map((s) => (
            <motion.div
              key={s.num}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-[24px] border border-border bg-card p-5 shadow-sm group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-accent/4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div className="relative z-10 flex items-center justify-between mb-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-border text-[10px] font-mono font-bold">
                  {s.num}
                </span>
                <div className={`h-6 w-6 rounded-full ${s.color} flex items-center justify-center text-[10px] font-bold`}>
                  {s.title.charAt(0)}
                </div>
              </div>
              <h3 className="text-sm font-bold text-foreground group-hover:text-accent transition-colors">
                {s.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {s.topics} {t("subjectsGrid.topics")}
              </p>
              <div className="mt-4 flex items-center gap-1 text-xs">
                <ArrowRight className="w-3 h-3 text-muted-foreground group-hover:text-accent transition-colors" />
                <span className="font-mono text-muted-foreground group-hover:text-accent transition-colors">Open subject</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
