"use client";

import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
  /** Once true, only fires once when in view. Default true. */
  once?: boolean;
  style?: CSSProperties;
};

/**
 * Splits a string by words and reveals each behind a mask using a
 * 115% → 0% Y translate. The wrapper uses `whileInView` so it
 * fires on scroll as well as on initial mount.
 */
export function TextReveal({
  children,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.06,
  once = true,
  style,
}: Props) {
  const words = children.split(/(\s+)/);
  const Tag = motion[as] as typeof motion.h2;

  return (
    <Tag
      className={cn(className)}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-15% 0px -15% 0px" }}
      transition={{ delayChildren: delay, staggerChildren: stagger }}
      aria-label={children}
    >
      {words.map((word, i) =>
        /\s+/.test(word) ? (
          <span key={`s-${i}`} aria-hidden>
            {word}
          </span>
        ) : (
          <Word key={`w-${i}`}>{word}</Word>
        )
      )}
    </Tag>
  );
}

function Word({ children }: { children: ReactNode }) {
  return (
    <span className="reveal-mask" aria-hidden>
      <motion.span
        variants={{
          hidden: { y: "115%" },
          show: { y: "0%", transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] } },
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}
