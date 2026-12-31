"use client";

import { motion, useReducedMotion } from "framer-motion";

export function Logo({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={{ rotate: 360, scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
      transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 17 }}
      className={["flex items-center gap-2", className].filter(Boolean).join(" ")}
    >
      <div className="relative w-7 h-7">
        {/* Rising arc / spark */}
        <motion.path
          d="M 2.5 0.5 Q 2.5 -6 5 -4 Q 7.5 -2 7.5 0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          pathLength={1}
          style={{ display: prefersReducedMotion ? "none" : undefined }}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            repeat: Infinity,
            repeatType: "reverse",
            duration: 2.5,
            ease: "easeInOut",
          }}
        />
        {/* Spark dot */}
        <motion.circle
          cx="5"
          cy="-4"
          r="1.2"
          fill="currentColor"
          style={{ display: prefersReducedMotion ? "none" : undefined }}
          animate={{ y: [-4, -8, -4] }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "easeInOut",
          }}
        />
        {/* Book spine */}
        <path
          d="M 2.5 0.5 V 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Left page */}
        <path
          d="M 2.5 0.5 Q 0.2 2 0.5 6 Q 1 5.5 2.5 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Right page */}
        <path
          d="M 2.5 0.5 Q 4.8 2 4.5 6 Q 4 5.5 2.5 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </div>
      <span className="text-xl font-bold tracking-tight">Mustaqil</span>
      <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
        prep
      </span>
    </motion.div>
  );
}
