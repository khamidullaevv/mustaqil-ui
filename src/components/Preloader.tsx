"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";

export function Preloader() {
  const { mounted } = useTheme();
  const [show, setShow] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setShow(false);
      return;
    }
    const timer = setTimeout(() => setShow(false), 1000);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  if (!mounted || prefersReducedMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="relative w-6 h-6">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground text-[10px] font-mono font-bold shadow-[0_0_12px_rgba(255,77,46,0.5)]">
                M
              </div>
            </div>
            <motion.span
              className="text-xl font-bold tracking-tight"
              whileHover={{ scale: 1.05 }}
            >
              Mustaqil
            </motion.span>
          </div>
          <div className="w-full max-w-xs h-1 rounded-full bg-border overflow-hidden">
            <motion.div
              className="h-full bg-accent rounded-full"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1, ease: "easeInOut" }}
            />
          </div>
          <motion.div
            className="mt-4 w-2 h-2 rounded-full bg-accent shadow-[0_0_12px_rgba(255,77,46,0.6)]"
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
