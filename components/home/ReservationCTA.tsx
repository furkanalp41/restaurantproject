"use client";

import { TextReveal } from "@/components/motion/TextReveal";
import { Parallax } from "@/components/motion/Parallax";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { motion } from "motion/react";

export function ReservationCTA() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <Parallax speed={0.3} className="absolute inset-0">
        <div
          aria-hidden
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 30%, rgba(201,168,106,0.25) 0%, rgba(58,15,15,0.4) 35%, rgba(10,9,8,1) 75%)",
          }}
        />
      </Parallax>

      <div className="relative z-10 mx-auto flex w-full max-w-[var(--container-shell)] flex-col items-start gap-12 px-[var(--shell)] py-40 lg:py-56">
        <p className="eyebrow">An invitation</p>
        <TextReveal
          as="h2"
          className="max-w-5xl font-display text-[clamp(2.75rem,7.5vw,8rem)] leading-[0.95] tracking-[-0.03em] text-bone"
          stagger={0.06}
        >
          The counter is small. The evenings are few. We hope to see you.
        </TextReveal>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10"
        >
          <MagneticButton href="/reservations">Reserve a seat</MagneticButton>
          <p className="font-italic text-xl text-bone/70">
            Reservations open on the 1st of each month, for the month following.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
