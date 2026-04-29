"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { chefTimeline } from "@/lib/menu-data";

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 30%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} className="relative bg-ink py-32 sm:py-48">
      <div className="mx-auto w-full max-w-[var(--container-shell)] px-[var(--shell)]">
        <p className="eyebrow">A chronology</p>
        <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1] tracking-[-0.03em] text-bone">
          Twenty-one years, from her apprenticeship to the third star.
        </h2>

        <div className="relative mt-24 grid grid-cols-1 gap-y-16 lg:grid-cols-12">
          {/* Vertical rule */}
          <div className="absolute left-3 top-0 bottom-0 hidden w-px bg-bone/10 lg:left-1/2 lg:block">
            <motion.div
              style={{ scaleY: lineScale, transformOrigin: "top" }}
              className="absolute inset-0 bg-gold"
            />
          </div>

          {chefTimeline.map((entry, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={entry.year}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{
                  duration: 0.9,
                  delay: i * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative lg:col-span-6 ${
                  isLeft
                    ? "lg:text-right lg:pr-16"
                    : "lg:col-start-7 lg:pl-16"
                }`}
              >
                {/* Dot on rule */}
                <span
                  aria-hidden
                  className={`absolute top-2 hidden h-2 w-2 -translate-y-1/2 rounded-full bg-gold lg:block ${
                    isLeft ? "right-[-3.25rem]" : "left-[-3.25rem]"
                  }`}
                />
                <p className="font-display text-5xl tracking-[-0.02em] text-gold sm:text-6xl">
                  {entry.year}
                </p>
                <h3 className="mt-4 font-display text-2xl tracking-[-0.01em] text-bone sm:text-3xl">
                  {entry.title}
                </h3>
                <p
                  className={`mt-4 max-w-md text-base leading-7 text-bone/70 ${
                    isLeft ? "lg:ml-auto" : ""
                  }`}
                >
                  {entry.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
