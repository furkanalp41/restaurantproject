import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative border-t border-bone/10 bg-ink text-bone">
      <div className="mx-auto w-full max-w-[var(--container-shell)] px-[var(--shell)] pb-10 pt-24 sm:pb-14 sm:pt-32">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">A counter of twelve movements</p>
            <h2 className="mt-6 font-display text-5xl leading-[0.95] tracking-[-0.03em] sm:text-7xl">
              Æther.
            </h2>
            <p className="mt-8 max-w-md font-italic text-2xl leading-snug text-bone/80">
              We seat twelve guests an evening. We serve one menu. We do not
              answer the telephone after nine.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 lg:col-span-7 lg:grid-cols-3">
            <div>
              <p className="eyebrow">Visit</p>
              <address className="mt-5 not-italic text-sm leading-7 text-bone/70">
                14 Quai des Grands Augustins
                <br />
                75006 Paris
                <br />
                France
              </address>
            </div>
            <div>
              <p className="eyebrow">Hours</p>
              <ul className="mt-5 space-y-1 text-sm leading-7 text-bone/70">
                <li>Wed — Sat</li>
                <li>One seating · 19:30</li>
                <li>Closed Sun — Tue</li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">Connect</p>
              <ul className="mt-5 space-y-2 text-sm leading-7 text-bone/70">
                <li>
                  <a className="hover:text-gold" href="mailto:reserve@aether.fr">
                    reserve@aether.fr
                  </a>
                </li>
                <li>
                  <a className="hover:text-gold" href="tel:+33142000000">
                    +33 1 42 00 00 00
                  </a>
                </li>
                <li>
                  <a className="hover:text-gold" href="#">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col items-start gap-6 border-t border-bone/10 pt-8 text-xs uppercase tracking-[0.28em] text-bone/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Æther — Société par actions simplifiée</p>
          <ul className="flex flex-wrap gap-8">
            <li>
              <Link className="hover:text-bone" href="/about">
                Story
              </Link>
            </li>
            <li>
              <Link className="hover:text-bone" href="/menu">
                Menu
              </Link>
            </li>
            <li>
              <Link className="hover:text-bone" href="/reservations">
                Reservations
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
