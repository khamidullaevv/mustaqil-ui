"use client";

import { useEffect, useState } from "react";
import { useScroll, useTransform, useReducedMotion, motion } from "framer-motion";

export function StudyBackdrop() {
  const { scrollY } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const [cursor, setCursor] = useState({ x: -9999, y: -9999 });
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
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
          backgroundColor: "transparent",
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full overflow-hidden"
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
          color: "var(--watermark)",
          whiteSpace: "nowrap",
          fontFamily: "var(--font-mono)",
          ...(prefersReducedMotion ? {} : { x: wx, y: wy }),
        }}
      >
        MASTERY
      </motion.div>

      <div
        className="absolute left-0 top-0 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(circle, var(--spotlight) 0%, transparent 65%)",
          transform: `translate(${cursor.x}px, ${cursor.y}px) translate(-50%, -50%)`,
        }}
      />
    </div>
  );
}
