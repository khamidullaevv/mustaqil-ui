"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useT } from "@/components/useT";
import { Check, BarChart3, Trophy, Clock, PenTool } from "lucide-react";

const tabs = [
  { id: "task", labelKey: "productPreview.tabs.task", icon: <PenTool className="w-4 h-4" /> },
  { id: "streak", labelKey: "productPreview.tabs.streak", icon: <Clock className="w-4 h-4" /> },
  { id: "analytics", labelKey: "productPreview.tabs.analytics", icon: <BarChart3 className="w-4 h-4" /> },
  { id: "leaderboard", labelKey: "productPreview.tabs.leaderboard", icon: <Trophy className="w-4 h-4" /> },
];

const tabContents: Record<string, React.ReactNode> = {
  task: (
    <div className="flex items-center justify-center h-full p-4">
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-xl border border-border bg-background flex items-center justify-center text-accent">
          <PenTool className="w-5 h-5" />
        </div>
        <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
          {[0, 1, 2, 3].map((i) => (
            <button key={i} className="rounded-xl border border-border bg-background p-3 text-xs text-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
              Option {i + 1}
            </button>
          ))}
        </div>
        <div className="w-full h-1 bg-border rounded-full mt-2 overflow-hidden">
          <div className="h-full bg-accent w-[65%] rounded-full" />
        </div>
      </div>
    </div>
  ),
  streak: (
    <div className="flex items-center justify-center h-full p-4">
      <div className="flex flex-col items-center gap-4">
        <div className="text-2xl font-mono font-bold text-accent">12</div>
        <div className="flex items-center gap-1 text-xs font-mono text-muted-foreground uppercase">
          <span className="text-accent">🔥</span> streak
        </div>
        <div className="grid grid-cols-7 gap-1 w-full max-w-xs">
          {[...Array(7)].map((_, i) => (
            <div key={i} className={`h-3 rounded-sm ${i < 5 ? "bg-accent" : "bg-border"}`} />
          ))}
        </div>
        <p className="text-xs text-muted-foreground">12 days streak</p>
      </div>
    </div>
  ),
  analytics: (
    <div className="flex items-center justify-center h-full p-4">
      <div className="flex h-24 w-full max-w-xs items-stretch gap-2">
        {[82, 64, 47, 91, 55, 73, 88].map((v, i) => (
          <div key={i} className="flex h-full min-w-0 flex-1 items-end">
            <motion.div
              className="w-full origin-bottom rounded-sm bg-accent"
              style={{ height: `${v}%` }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        ))}
      </div>
    </div>
  ),
  leaderboard: (
    <div className="flex flex-col items-center justify-center h-full p-4">
      <div className="w-full max-w-xs space-y-2">
        {[
          { rank: 1, name: "A. Karimova", pts: 1240, crown: true },
          { rank: 2, name: "B. Aliyev", pts: 1180 },
          { rank: 3, name: "C. Nazarov", pts: 1120 },
        ].map((row) => (
          <div key={row.rank} className="flex items-center gap-3 px-3 py-2 rounded-xl border border-border bg-background text-xs">
            <span className="w-5 text-center font-mono font-bold text-muted-foreground">#{row.rank}</span>
            <span className="flex-1 text-foreground">{row.name}</span>
            <span className="text-right w-16 font-mono text-muted-foreground">{row.pts}</span>
            {row.crown && <span className="text-yellow-400">👑</span>}
          </div>
        ))}
      </div>
    </div>
  ),
};

export function ProductPreview() {
  const t = useT();
  const [active, setActive] = useState<string>("task");

  return (
    <section className="relative z-10 py-20 border-y border-border bg-background/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between mb-12">
          <div>
            <span className="inline-block px-2 py-0.5 rounded-full border border-border bg-card text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
              {t("app.dashboard")}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">{t("productPreview.title")}</h2>
          </div>
        </div>
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 order-first lg:order-last">
            <div className="space-y-2">
              {tabs.map((tab) => {
                const isActive = active === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActive(tab.id)}
                    aria-pressed={isActive}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left transition-all duration-200 ${
                      isActive
                        ? "border-accent bg-accent/5 text-accent shadow-sm"
                        : "border-border bg-background text-muted-foreground hover:bg-muted-foreground/5 hover:text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {tab.icon}
                      <span className="text-sm font-medium">{t(tab.labelKey)}</span>
                    </div>
                    {isActive && <Check className="w-4 h-4" />}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="rounded-[24px] border border-border bg-card p-6 shadow-sm aspect-video relative overflow-hidden"
              >
                {tabContents[active]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
