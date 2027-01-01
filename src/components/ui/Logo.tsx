"use client";

import { motion, useReducedMotion } from "framer-motion";

export function Logo({
  className,
  withText = true,
}: {
  className?: string;
  withText?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const draw = prefersReducedMotion
    ? undefined
    : { initial: { pathLength: 0 }, animate: { pathLength: 1 } };

  return (
    <span
      className={[
        "inline-flex select-none items-center gap-2",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <motion.span
        className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center"
        whileHover={prefersReducedMotion ? undefined : { rotate: 360, scale: 1.08 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
        transition={{ type: "spring", stiffness: 320, damping: 18 }}
      >
        <svg
          width="30"
          height="30"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="text-accent"
        >
          {/* Open book — left page */}
          <motion.path
            d="M16 12 C12.6 10.1 8.6 10 5 11.4 V25.4 C8.6 24 12.6 24.1 16 26 Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...draw}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
          {/* Open book — right page */}
          <motion.path
            d="M16 12 C19.4 10.1 23.4 10 27 11.4 V25.4 C23.4 24 19.4 24.1 16 26 Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...draw}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.12 }}
          />
          {/* Spine */}
          <motion.path
            d="M16 12 V26"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            {...draw}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.24 }}
          />
          {/* Rising success arc */}
          <motion.path
            d="M7.5 8.5 C11.5 3.8 18.5 2.8 24 5.6"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            {...draw}
            transition={{ duration: 0.85, ease: "easeOut", delay: 0.4 }}
          />
          {/* Spark at arc tip */}
          <motion.path
            d="M25.6 2.6 L26.5 4.7 L28.6 5.6 L26.5 6.5 L25.6 8.6 L24.7 6.5 L22.6 5.6 L24.7 4.7 Z"
            fill="currentColor"
            initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.05, type: "spring", stiffness: 500, damping: 15 }}
            style={{ transformOrigin: "25.6px 5.6px" }}
          />
        </svg>
      </motion.span>
      {withText && (
        <span className="flex flex-col leading-none">
          <span className="text-lg font-bold tracking-tight text-foreground">
            Mustaqil
          </span>
          <span className="mt-1 text-[9px] font-mono uppercase tracking-[0.24em] text-muted-foreground">
            prep
          </span>
        </span>
      )}
    </span>
  );
}
