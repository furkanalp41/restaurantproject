"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  className?: string;
  /** -1 → 1 — how strongly the element parallaxes against scroll. */
  speed?: number;
};

export function Parallax({ children, className, speed = 0.25 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Translate from + to - by `speed * 100px`
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`${speed * 80}px`, `${-speed * 80}px`]
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div style={{ y }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
