"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/", label: "Counter" },
  { href: "/about", label: "Story" },
  { href: "/menu", label: "Menu" },
  { href: "/reservations", label: "Reservations" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeDrawer = () => setOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background,border,backdrop-filter] duration-500",
        scrolled
          ? "border-b border-bone/10 bg-ink/70 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-[var(--container-shell)] items-center justify-between px-[var(--shell)] sm:h-20"
      >
        <Link
          href="/"
          aria-label="Æther — home"
          className="group relative flex items-center gap-2"
        >
          <span className="font-display text-2xl tracking-[-0.04em] text-bone">
            Æther
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.4em] text-mute sm:inline">
            est. 2019
          </span>
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group relative inline-flex items-center text-[13px] uppercase tracking-[0.28em] text-bone/70 transition-colors hover:text-bone"
                >
                  <span
                    className={cn(
                      "transition-colors",
                      active && "text-bone"
                    )}
                  >
                    {item.label}
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100",
                      active && "scale-x-100"
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/reservations"
            className="group relative inline-flex h-10 items-center overflow-hidden border border-bone/40 px-5 text-[11px] uppercase tracking-[0.32em] text-bone transition-colors hover:text-ink"
          >
            <span className="relative z-10">Reserve</span>
            <span
              aria-hidden
              className="absolute inset-0 -translate-y-full bg-bone transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
            />
          </Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-16 z-30 bg-ink/95 backdrop-blur-sm md:hidden"
          >
            <ul className="flex flex-col gap-2 px-[var(--shell)] py-12">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.08 + i * 0.06,
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={closeDrawer}
                    className="block border-b border-bone/10 py-5 font-display text-4xl tracking-[-0.02em] text-bone"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
