"use client";

import { motion } from "motion/react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { TextReveal } from "@/components/motion/TextReveal";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[720px] w-full overflow-hidden bg-ink">
      {/* Background media: video if available, falls back to a styled gradient. */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/video/hero-poster.jpg"
          className="h-full w-full object-cover opacity-60"
          // The src is intentionally relative to /public — drop the asset
          // there to upgrade. Without it, the poster + gradient stand in.
          src="/video/hero.mp4"
          aria-hidden
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,9,8,0.4)_45%,rgba(10,9,8,0.95)_100%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink"
        />
      </div>

      <div className="relative z-10 flex h-full w-full flex-col">
        {/* top eyebrow */}
        <div className="mx-auto mt-24 flex w-full max-w-[var(--container-shell)] items-center justify-between px-[var(--shell)] sm:mt-28">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="eyebrow"
          >
            Paris · Reservation only · 12 seats
          </motion.p>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="hidden text-[10px] uppercase tracking-[0.32em] text-bone/50 md:inline"
          >
            ★ ★ ★ — Guide Michelin 2024
          </motion.span>
        </div>

        {/* Centerpiece headline */}
        <div className="relative mx-auto mt-auto flex w-full max-w-[var(--container-shell)] flex-col items-start px-[var(--shell)] pb-32 sm:pb-40">
          <TextReveal
            as="h1"
            className="font-display text-[clamp(3.25rem,11vw,11rem)] leading-[0.92] tracking-[-0.04em] text-bone"
            stagger={0.09}
          >
            An Evening
          </TextReveal>
          <TextReveal
            as="h1"
            delay={0.18}
            className="font-display text-[clamp(3.25rem,11vw,11rem)] leading-[0.92] tracking-[-0.04em] text-bone"
          >
            In Twelve
          </TextReveal>
          <TextReveal
            as="h1"
            delay={0.36}
            className="font-display text-[clamp(3.25rem,11vw,11rem)] leading-[0.92] tracking-[-0.04em] text-gold-soft italic"
            stagger={0.09}
          >
            Movements.
          </TextReveal>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 max-w-md font-italic text-2xl leading-snug text-bone/85"
          >
            A twelve-seat counter at the river&rsquo;s edge. One menu. Cooked over
            embers, served without ceremony, finished before midnight.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 flex items-center gap-6"
          >
            <MagneticButton href="/reservations">Reserve a seat</MagneticButton>
            <a
              href="/menu"
              className="text-[11px] uppercase tracking-[0.32em] text-bone/70 underline-offset-8 hover:text-bone hover:underline"
            >
              Read the menu →
            </a>
          </motion.div>
        </div>

        {/* Bottom hairline + scroll cue */}
        <div className="absolute inset-x-0 bottom-8 mx-auto flex w-full max-w-[var(--container-shell)] items-end justify-between px-[var(--shell)] text-[10px] uppercase tracking-[0.32em] text-bone/50">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
          >
            Scroll
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="hidden sm:inline"
          >
            48° 51′ N · 2° 21′ E
          </motion.span>
        </div>
      </div>

      {/* If the asset isn't present, this image hidden — but rendering it
          warms the layout for poster fallback. */}
      <noscript>
        <Image
          src="/video/hero-poster.jpg"
          alt=""
          fill
          aria-hidden
          priority
          className="object-cover opacity-60"
        />
      </noscript>
    </section>
  );
}
