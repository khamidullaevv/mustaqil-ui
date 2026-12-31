"use client";

import { motion } from "framer-motion";
import { useT } from "@/components/useT";
import { Zap, Shield, Flame, Target } from "lucide-react";

const features = [
  {
    titleKey: "features.f1Title",
    descKey: "features.f1Desc",
    icon: <Target className="w-5 h-5" />,
  },
  {
    titleKey: "features.f2Title",
    descKey: "features.f2Desc",
    icon: <Zap className="w-5 h-5" />,
  },
  {
    titleKey: "features.f3Title",
    descKey: "features.f3Desc",
    icon: <Flame className="w-5 h-5" />,
  },
  {
    titleKey: "features.f4Title",
    descKey: "features.f4Desc",
    icon: <Shield className="w-5 h-5" />,
  },
];

export function Features() {
  const t = useT();

  return (
    <section className="relative z-10 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between mb-12">
          <div>
            <span className="inline-block px-2 py-0.5 rounded-full border border-border bg-card text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
              {t("app.appName")}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">{t("features.title")}</h2>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.titleKey}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-[24px] border border-border bg-card p-6 shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-accent/5 text-accent mb-4 group relative overflow-hidden">
                <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {f.icon}
              </div>
              <h4 className="text-sm font-bold text-foreground">{t(f.titleKey)}</h4>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{t(f.descKey)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
