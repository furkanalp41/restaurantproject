"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import Link from "next/link";
import type { ComponentProps, MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Common = {
  children: ReactNode;
  className?: string;
  /** intensity 0-1 — how strongly the button drifts toward the cursor */
  strength?: number;
};

type ButtonProps = Common & {
  href?: undefined;
} & Omit<ComponentProps<"button">, "ref">;

type LinkProps = Common & {
  href: string;
} & Omit<ComponentProps<typeof Link>, "ref" | "href">;

type Props = ButtonProps | LinkProps;

export function MagneticButton({
  children,
  className,
  strength = 0.35,
  ...rest
}: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 240, damping: 18, mass: 0.4 });

  function handleMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  }
  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  const inner = (
    <motion.span
      style={{ x: sx, y: sy }}
      className={cn(
        "group relative inline-flex h-14 items-center justify-center overflow-hidden border border-bone/40 px-8 text-[11px] uppercase tracking-[0.32em] text-bone transition-colors duration-300 hover:text-ink",
        className
      )}
    >
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className="absolute inset-0 -translate-y-full bg-bone transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
      />
    </motion.span>
  );

  if ("href" in rest && rest.href) {
    const { href, ...linkRest } = rest as LinkProps;
    return (
      <Link
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        {...linkRest}
      >
        {inner}
      </Link>
    );
  }

  const buttonRest = rest as ButtonProps;
  return (
    <button onMouseMove={handleMove} onMouseLeave={handleLeave} {...buttonRest}>
      {inner}
    </button>
  );
}
