import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center bg-ink pt-32">
      <div className="mx-auto w-full max-w-[var(--container-shell)] px-[var(--shell)]">
        <p className="eyebrow">404 · Off the map</p>
        <h1 className="mt-6 font-display text-[clamp(3.5rem,12vw,12rem)] leading-[0.9] tracking-[-0.04em] text-bone">
          A quiet corridor.
        </h1>
        <p className="mt-8 max-w-xl font-italic text-2xl leading-snug text-bone/80">
          The page you are looking for has not been plated tonight. Allow us to
          show you back to the counter.
        </p>
        <div className="mt-12 flex flex-wrap gap-6 text-[11px] uppercase tracking-[0.32em]">
          <Link href="/" className="border border-bone px-8 py-4 text-bone hover:bg-bone hover:text-ink">
            Return home
          </Link>
          <Link href="/reservations" className="text-bone/70 underline-offset-8 hover:text-bone hover:underline">
            Reserve a seat →
          </Link>
        </div>
      </div>
    </section>
  );
}
