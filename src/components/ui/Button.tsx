"use client";

import * as React from "react";
import { motion } from "framer-motion";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "accent" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

const variants = {
  hover: { scale: 1.02 },
  tap: { scale: 0.98 },
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
// eslint-disable-next-line @typescript-eslint/no-unused-vars
  function Button({ className, variant = "accent", size = "md", isLoading, children, disabled, onDrag: _onDrag, onDragStart: _onDragStart, onDragEnd: _onDragEnd, onAnimationStart: _onAnimationStart, onAnimationEnd: _onAnimationEnd, onAnimationIteration: _onAnimationIteration, ...props }, ref) {
    const base =
      "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none";
    const sizeStyles: Record<string, string> = {
      sm: "h-9 px-3 text-xs",
      md: "h-11 px-4 text-sm",
      lg: "h-12 px-6 text-base",
    };
    const variantStyles: Record<string, string> = {
      accent: "rounded-full bg-accent text-accent-foreground shadow-sm hover:scale-[1.02] active:scale-[0.96]",
      outline: "rounded-full border border-border bg-background text-foreground hover:bg-muted-foreground/5 hover:text-accent",
      ghost: "rounded-full bg-background text-foreground hover:bg-accent hover:text-accent-foreground",
    };
    const ripple =
      "relative overflow-hidden after:absolute after:inset-0 after:bg-accent/20 after:opacity-0 after:transition-opacity after:pointer-events-none";

    return (
      <motion.button
        ref={ref}
        disabled={disabled || isLoading}
        className={[
          base,
          sizeStyles[size],
          variantStyles[variant],
          variant === "accent" ? ripple : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        whileHover={!disabled ? variants.hover : undefined}
        whileTap={!disabled ? variants.tap : undefined}
        {...props}
      >
        {isLoading ? (
          <motion.span
            className="flex items-center gap-2"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          >
            <svg
              className="w-4 h-4 text-accent-foreground animate-spin"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            {children}
          </motion.span>
        ) : (
          children
        )}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
