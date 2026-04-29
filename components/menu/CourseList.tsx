"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { courses } from "@/lib/menu-data";
import { PairingToggle } from "./PairingToggle";

export function CourseList() {
  const [view, setView] = useState<"tasting" | "pairing">("tasting");

  return (
    <section className="relative bg-ink pb-32 pt-16 sm:pb-48 sm:pt-24">
      <div className="mx-auto w-full max-w-[var(--container-shell)] px-[var(--shell)]">
        <div className="mb-16 flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">The Courses</p>
            <h2 className="mt-4 font-display text-3xl tracking-[-0.02em] text-bone sm:text-4xl">
              I — XII.
            </h2>
          </div>
          <PairingToggle value={view} onChange={setView} />
        </div>

        <ol className="border-t border-bone/10">
          {courses.map((c, i) => (
            <motion.li
              key={c.numeral}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.7,
                delay: (i % 3) * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative grid grid-cols-12 items-baseline gap-6 border-b border-bone/10 py-10 transition-colors hover:bg-ash/40 sm:py-14"
            >
              <span className="col-span-2 font-display text-3xl text-gold sm:col-span-1 sm:text-5xl">
                {c.numeral}
              </span>
              <div className="col-span-10 sm:col-span-6">
                <h3 className="font-display text-2xl tracking-[-0.02em] text-bone sm:text-3xl">
                  {c.title}
                </h3>
                <p className="mt-3 max-w-xl text-base leading-7 text-bone/70">
                  {c.description}
                </p>
                <p className="mt-4 text-[11px] uppercase tracking-[0.32em] text-bone/40">
                  {c.ingredients}
                </p>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {view === "pairing" && (
                  <motion.div
                    key="pairing"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="col-span-12 mt-2 border-t border-bone/10 pt-6 text-bone/80 sm:col-span-5 sm:col-start-8 sm:mt-0 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0"
                  >
                    <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
                      Pairing
                    </p>
                    <p className="mt-3 font-italic text-xl leading-snug text-bone">
                      {c.pairing.name}
                    </p>
                    <p className="mt-1 text-sm text-bone/60">
                      {c.pairing.region}
                      {c.pairing.vintage ? ` · ${c.pairing.vintage}` : ""}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          ))}
        </ol>

        <p className="mt-16 max-w-3xl text-[11px] uppercase tracking-[0.32em] text-bone/40">
          Allergens, dietary considerations & seasonal substitutions can be
          discussed at the time of reservation. The menu is a single offering;
          no à la carte service is available.
        </p>
      </div>
    </section>
  );
}
