"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import { useT } from "@/components/useT";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/Reveal";
import { QuickTest } from "./QuickTest";
import { localeFromPathname, withLocale } from "@/lib/locale-path";

type MagneticButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration"
> & { children: React.ReactNode };

function MagneticButton({ children, className, ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = e.clientX - rect.left - rect.width / 2;
    const ny = e.clientY - rect.top - rect.height / 2;
    setX(nx * 0.4);
    setY(ny * 0.4);
  };

  const handleMouseLeave = () => {
    setX(0);
    setY(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x, y }}
      transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 17 }}
      className={[
        "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-accent text-accent-foreground px-6 py-3 text-sm font-medium shadow-[0_0_20px_rgba(255,77,46,0.4)] hover:scale-[1.02] active:scale-[0.96] transition-transform",
        className,
      ].filter(Boolean).join(" ")}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.button>
  );
}

export function Hero() {
  const t = useT();
  const router = useRouter();
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative z-10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 items-start">
          <div className="lg:pr-8">
            <div className="relative z-10 mb-6">
              <motion.div
                className="absolute -top-20 -left-4 w-64 h-64 rounded-full border border-accent/20 opacity-40 blur-[60px]"
                animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                style={{ display: prefersReducedMotion ? "none" : undefined }}
              />
              <svg
                className="absolute -top-16 -left-2 w-32 h-32 opacity-30"
                style={{ display: prefersReducedMotion ? "none" : undefined }}
              >
                <path
                  d="M 20 16 Q 60 -40 120 20 T 220 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="400"
                  strokeDashoffset="400"
                  style={{ animation: "arc 4s ease-in-out infinite" }}
                />
                <style>{`@keyframes arc { to { stroke-dashoffset: 0; } }`}</style>
              </svg>
              <Reveal delay={0}>
                <span className="inline-block px-2.5 py-1 rounded-full border border-border bg-card text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                  {t("hero.eyebrow")}
                </span>
              </Reveal>
            </div>
            <Reveal delay={0.06}>
              <motion.h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0, duration: 0.4 }}
                >
                  {t("hero.title").split(" ").map((word, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08, duration: 0.4 }}
                    >
                      {word}{i < t("hero.title").split(" ").length - 1 ? " " : ""}
                    </motion.span>
                  ))}
                </motion.span>
              </motion.h1>
            </Reveal>
            <Reveal delay={0.12}>
              <motion.p className="mt-4 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-md">
                {t("hero.subtitle")}
              </motion.p>
            </Reveal>
            <div className="mt-8 space-y-3">
              {[
                { key: "bullet1" },
                { key: "bullet2" },
                { key: "bullet3" },
              ].map((b, i) => (
                <Reveal key={b.key} delay={0.18 + i * 0.06} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent text-accent-foreground text-[10px] flex items-center justify-center font-mono font-bold flex-shrink-0">✓</div>
                  <p className="text-sm text-foreground leading-snug">{t(`hero.${b.key}`)}</p>
                </Reveal>
              ))}
            </div>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <MagneticButton
                className="w-full sm:w-auto"
                onClick={() => router.push(withLocale(locale, "/test"))}
              >
                <Play className="w-4 h-4" />
                {t("hero.ctaPrimary")}
              </MagneticButton>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => router.push(withLocale(locale, "/subjects"))}
              >
                {t("hero.ctaSecondary")}
              </Button>
            </div>
          </div>
          <div className="relative z-10">
            <QuickTest />
          </div>
        </div>
      </div>
    </section>
  );
}
