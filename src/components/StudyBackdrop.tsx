"use client";

import { useEffect, useState } from "react";
import { useScroll, useTransform, useReducedMotion, motion } from "framer-motion";

/** Isolated cursor glow: own state + listener so pointer moves never re-render the rest of the backdrop. */
function CursorSpotlight() {
  const [pos, setPos] = useState({ x: -9999, y: -9999 });

  useEffect(() => {
    let raf = 0;
    let tx = -9999;
    let ty = -9999;
    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setPos({ x: tx, y: ty });
        raf = 0;
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full"
      style={{
        pointerEvents: "none",
        background: "radial-gradient(circle, var(--spotlight) 0%, transparent 65%)",
        transform: `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`,
      }}
    />
  );
}

export function StudyBackdrop() {
  const { scrollY } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const wx = useTransform(scrollY, [0, 2000], [-40, 40]);
  const wy = useTransform(scrollY, [0, 2000], [-20, 20]);

  const curveAnim = prefersReducedMotion
    ? undefined
    : "grow 7s ease-in-out 1 both";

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
          style={{ animation: curveAnim }}
        />
        <path
          d="M 0 480 C 400 70 800 830 1000 650"
          fill="none"
          stroke="url(#accentGrad)"
          strokeWidth="1.5"
          strokeDasharray="800"
          strokeDashoffset="800"
          style={{ animation: curveAnim, animationDelay: "0.8s" }}
        />
        <path
          d="M 100 700 C 500 120 900 980 1000 720"
          fill="none"
          stroke="url(#accentGrad)"
          strokeWidth="1"
          strokeDasharray="900"
          strokeDashoffset="900"
          style={{ animation: curveAnim, animationDelay: "1.6s" }}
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

      <CursorSpotlight />
    </div>
  );
}
