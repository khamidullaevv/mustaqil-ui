"use client";

import { useEffect, useState } from "react";
import { useScroll, useTransform, useReducedMotion, motion } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

export function StudyBackdrop() {
  const { theme } = useTheme();
  const { scrollY } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const wx = useTransform(scrollY, [0, 2000], [-40, 40]);
  const wy = useTransform(scrollY, [0, 2000], [-20, 20]);

  useEffect(() => {
    let ticking = false;
    const onMove = (e: MouseEvent) => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setCursor({ x: e.clientX, y: e.clientY });
        ticking = false;
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div
        className="inset-0 opacity-40"
        style={{
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
          backgroundColor: "transparent",
        }}
      />

      <svg
        className="inset-0 w-full h-full overflow-hidden"
        style={{ display: prefersReducedMotion ? "none" : undefined }}
      >
        <defs>
          <linearGradient id="accentGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.4} />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <path
          d="M 0 620 C 330 180 660 940 1000 540"
          fill="none"
          stroke="url(#accentGrad)"
          strokeWidth="2"
          strokeDasharray="1000"
          strokeDashoffset="1000"
          style={{
            animation: prefersReducedMotion ? "none" : "grow 6s ease-in-out infinite",
          }}
        />
        <path
          d="M 0 480 C 400 70 800 830 1000 650"
          fill="none"
          stroke="url(#accentGrad)"
          strokeWidth="1.5"
          strokeDasharray="800"
          strokeDashoffset="800"
          style={{
            animation: prefersReducedMotion ? "none" : "grow 9s ease-in-out infinite reverse",
          }}
        />
        <path
          d="M 100 700 C 500 120 900 980 1000 720"
          fill="none"
          stroke="url(#accentGrad)"
          strokeWidth="1"
          strokeDasharray="900"
          strokeDashoffset="900"
          style={{
            animation: prefersReducedMotion ? "none" : "grow 7.5s ease-in-out infinite",
          }}
        />
        <style>{`@keyframes grow { to { stroke-dashoffset: 0; } }`}</style>
      </svg>

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[120px] font-black select-none"
        style={{
          color: theme === "dark" ? "rgba(255, 255, 255, 0.02)" : "rgba(11, 11, 11, 0.02)",
          whiteSpace: "nowrap",
          fontFamily: "var(--font-mono)",
          ...(prefersReducedMotion ? {} : { x: wx, y: wy }),
        }}
      >
        MASTERY
      </motion.div>

      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-transparent from-accent/10 to-transparent blur-3xl"
        style={{
          pointerEvents: "none",
          transform: `translate(${cursor.x}px, ${cursor.y}px) translate(-50%, -50%)`,
          transition: prefersReducedMotion ? "none" : "transform 0.15s ease-out",
        }}
      />
    </div>
  );
}
