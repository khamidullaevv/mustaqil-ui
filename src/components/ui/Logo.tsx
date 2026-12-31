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
        {/* Open book spine */}
        <path
          d="M 3.5 0.5 V 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Left page curve */}
        <motion.path
          d="M 3.5 0.5 Q 1.2 2 1.0 6 Q 2 5.5 3.5 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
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
        {/* Right page curve */}
        <motion.path
          d="M 3.5 0.5 Q 5.8 2 6.0 6 Q 5 5.5 3.5 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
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
            delay: 0.6,
          }}
        />
        {/* Rising arc / spark */}
        <motion.path
          d="M 3.5 0.5 Q 3.5 -6 7 -4 Q 10.5 -2 10.5 0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          pathLength={1}
          style={{ display: prefersReducedMotion ? "none" : undefined }}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            repeat: Infinity,
            repeatType: "reverse",
            duration: 3,
            ease: "easeInOut",
          }}
        />
        {/* Spark dot */}
        <motion.circle
          cx="7"
          cy="-4"
          r="1.1"
          fill="currentColor"
          style={{ display: prefersReducedMotion ? "none" : undefined }}
          animate={{ y: [-4, -8, -4] }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "easeInOut",
          }}
        />
      </div>
      <span className="text-xl font-bold tracking-tight">Mustaqil</span>
      <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
        prep
      </span>
    </motion.div>
  );
}
