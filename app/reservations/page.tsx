import type { Metadata } from "next";
import { TextReveal } from "@/components/motion/TextReveal";
import { ReservationForm } from "@/components/reservations/ReservationForm";

export const metadata: Metadata = {
  title: "Reservations",
  description: "Reserve a seat at the counter. Twelve seats per evening.",
};

export default function ReservationsPage() {
  return (
    <section className="relative bg-ink pt-40 sm:pt-56">
      <div className="mx-auto grid w-full max-w-[var(--container-shell)] grid-cols-1 gap-16 px-[var(--shell)] pb-32 sm:pb-48 lg:grid-cols-12 lg:gap-12">
        <aside className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">Reservations</p>
          <TextReveal
            as="h1"
            className="mt-6 font-display text-[clamp(2.75rem,7vw,7rem)] leading-[0.95] tracking-[-0.04em] text-bone"
            stagger={0.06}
          >
            Reserve a seat
          </TextReveal>
          <TextReveal
            as="h1"
            delay={0.18}
            className="font-display text-[clamp(2.75rem,7vw,7rem)] leading-[0.95] tracking-[-0.04em] italic text-gold-soft"
          >
            at the counter.
          </TextReveal>
          <p className="mt-10 max-w-md font-italic text-xl leading-snug text-bone/80">
            The counter seats twelve. We open for service Wednesday through
            Saturday, with a single seating each evening at half past seven.
          </p>
          <ul className="mt-12 space-y-3 text-sm leading-7 text-bone/70">
            <li>
              <span className="text-bone">€385</span> per guest
            </li>
            <li>
              <span className="text-bone">€220</span> wine pairing (optional)
            </li>
            <li className="pt-3 text-[11px] uppercase tracking-[0.32em] text-bone/40">
              Service compris · Cash & card · 48h cancellation
            </li>
          </ul>
        </aside>

        <div className="lg:col-span-8">
          <ReservationForm />
        </div>
      </div>
    </section>
  );
}
