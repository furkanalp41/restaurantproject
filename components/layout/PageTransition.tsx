"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // Reset scroll on route change so transitions feel intentional
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative isolate"
      >
        <Curtain pathKey={pathname} />
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * Dark curtain that wipes up from the bottom on route enter.
 * Stacks above content during the first ~700ms, then disappears.
 */
function Curtain({ pathKey }: { pathKey: string }) {
  return (
    <motion.div
      key={`curtain-${pathKey}`}
      aria-hidden
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      style={{ transformOrigin: "top" }}
      className="pointer-events-none fixed inset-0 z-50 bg-ink"
    />
  );
}
