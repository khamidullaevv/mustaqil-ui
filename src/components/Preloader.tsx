"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShow(false), 950);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-background"
          aria-hidden="true"
        >
          <div className="mb-6 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-accent text-base font-black text-accent-foreground shadow-[0_8px_24px_-8px_rgba(255,77,46,0.7)]">
              M
            </span>
            <span className="text-2xl font-bold tracking-tight text-foreground">Mustaqil</span>
          </div>

          <div className="h-[3px] w-56 overflow-hidden rounded-full bg-border">
            <motion.div
              className="h-full w-full origin-left rounded-full bg-accent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <span className="mt-4 h-2 w-2 rounded-full bg-accent" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
