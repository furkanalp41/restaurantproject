"use client";

import { Marquee } from "@/components/motion/Marquee";

const PRESS = [
  "Le Monde",
  "Eater",
  "The World's 50 Best",
  "Guide Michelin",
  "Vogue",
  "Le Figaro",
  "Bon Appétit",
  "Financial Times",
  "Architectural Digest",
];

export function PressMarquee() {
  return (
    <section className="border-y border-bone/10 bg-ink py-10">
      <Marquee duration={48}>
        {PRESS.map((p) => (
          <span
            key={p}
            className="font-display text-3xl tracking-[-0.02em] text-bone/40 sm:text-5xl"
          >
            {p}
            <span className="mx-12 text-gold/40">✦</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
