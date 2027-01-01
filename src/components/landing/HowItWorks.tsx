"use client";

import { useT } from "@/components/useT";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "@/components/Reveal";

const steps = [
  { num: "01", titleKey: "howItWorks.step1", descKey: "howItWorks.step1Desc", icon: <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xs">📖</div> },
  { num: "02", titleKey: "howItWorks.step2", descKey: "howItWorks.step2Desc", icon: <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xs">⚡</div> },
  { num: "03", titleKey: "howItWorks.step3", descKey: "howItWorks.step3Desc", icon: <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xs">📈</div> },
];

export function HowItWorks() {
  const t = useT();

  return (
    <section className="relative z-10 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("app.howItWorks")}
          title={t("howItWorks.title")}
        />
        <div className="mt-16 relative grid lg:grid-cols-3 gap-8">
          <svg
            aria-hidden="true"
            className="absolute inset-0 -z-10 hidden h-full w-full opacity-20 motion-reduce:hidden lg:block"
          >
            <path
              d="M 60 40 Q 300 40 540 40 T 1020 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="2 14"
              strokeLinecap="round"
            />
            <circle cx="540" cy="40" r="3.5" fill="currentColor" />
          </svg>
          {steps.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.08} className="rounded-[24px] border border-border bg-card p-6 text-center shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-accent bg-accent text-accent-foreground text-xs font-mono font-bold mx-auto mb-4">
                {step.num}
              </div>
              {step.icon}
              <h4 className="mt-4 text-sm font-bold text-foreground">{t(step.titleKey)}</h4>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                {t(step.descKey)}
              </p>
              {i < steps.length - 1 && (
                <div className="mt-6 flex items-center justify-center">
                  <ArrowRight className="w-3 h-3 text-muted-foreground" />
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
