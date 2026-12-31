"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useT } from "@/components/useT";
import { ArrowRight } from "lucide-react";

const symbols = ["%", "∫", "A+", "Σ", "π", "✓", "100%"];

export function CtaBanner() {
  const t = useT();
  const prefersReducedMotion = useReducedMotion();
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !bannerRef.current) return;
    let ticking = false;
    const onMove = (e: MouseEvent) => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const rect = bannerRef.current!.getBoundingClientRect();
        setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        ticking = false;
      });
    };
    const el = bannerRef.current;
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [prefersReducedMotion]);

  return (
    <section className="relative z-10 py-20 overflow-hidden" ref={bannerRef}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[32px] border border-border bg-accent/5 p-8 md:p-12 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 rounded-full border border-accent/10"
                style={{
                  top: "50%",
                  left: "50%",
                  transform: `translate(-50%, -50%) scale(${0.4 + i * 0.3})`,
                }}
              />
            ))}
          </div>

          {symbols.map((sym, i) => {
            const tx = Math.sin(i) * 40 + cursor.x * 0.02;
            const ty = Math.cos(i) * 30 + cursor.y * 0.02;
            return (
              <motion.span
                key={sym}
                className="absolute text-[40px] font-bold select-none text-accent/10 pointer-events-none"
                style={{
                  top: `${20 + i * 15}%`,
                  left: `${10 + i * 18}%`,
                  transform: prefersReducedMotion
                    ? "none"
                    : `translate(${tx}px, ${ty}px)`,
                }}
              >
                {sym}
              </motion.span>
            );
          })}

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="inline-block px-2 py-0.5 rounded-full border border-border bg-card text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                {t("app.appName")}
              </span>
              <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                {t("ctaBanner.title")}
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">{t("ctaBanner.subtitle")}</p>
            </div>
            <div className="flex items-center gap-4">
              <button
                aria-label="Target"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:text-accent hover:border-accent transition-colors"
              >
                <span className="text-accent" aria-hidden="true">
                  🎯
                </span>
              </button>
              <button
                className="relative flex h-11 items-center justify-center gap-2 rounded-full bg-accent text-accent-foreground px-6 font-medium shadow-[0_0_20px_rgba(255,77,46,0.4)] hover:scale-[1.02] active:scale-[0.96] transition-transform overflow-hidden"
                onClick={() => {}}
              >
                <span className="relative z-10 flex items-center gap-1">
                  {t("ctaBanner.cta")}
                  <ArrowRight className="w-3 h-3" />
                </span>
                <span className="absolute inset-0 bg-accent/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
