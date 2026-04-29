"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

type Props = {
  value: "tasting" | "pairing";
  onChange: (v: "tasting" | "pairing") => void;
};

export function PairingToggle({ value, onChange }: Props) {
  return (
    <div
      role="tablist"
      aria-label="Menu view"
      className="relative inline-flex border border-bone/15 bg-ash p-1"
    >
      {(
        [
          { id: "tasting" as const, label: "Tasting" },
          { id: "pairing" as const, label: "With Wine Pairing" },
        ]
      ).map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={cn(
              "relative z-10 px-6 py-3 text-[11px] uppercase tracking-[0.32em] transition-colors",
              active ? "text-ink" : "text-bone/60 hover:text-bone"
            )}
          >
            {active && (
              <motion.span
                aria-hidden
                layoutId="pairing-indicator"
                className="absolute inset-0 -z-10 bg-bone"
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
