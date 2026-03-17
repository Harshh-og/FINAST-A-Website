"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { brandAssets, siteMeta } from "@/lib/data";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/bank", label: "Bank" },
  { href: "/events", label: "Events" },
  { href: "/schedule", label: "Schedule" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/register", label: "Register" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="section-shell pt-4">
        <div
          className={`rounded-full border px-4 sm:px-5 transition-all duration-300 ${
            scrolled
              ? "border-white/10 bg-[#090f18]/88 shadow-soft backdrop-blur-2xl"
              : "border-white/8 bg-white/[0.03] backdrop-blur-xl"
          }`}
        >
          <div className="flex h-16 items-center justify-between gap-4">
            <Link href="/" className="flex min-w-0 items-center gap-3 text-white">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                <Image
                  src={brandAssets[0].image}
                  alt={`${siteMeta.shortName} logo`}
                  width={44}
                  height={44}
                  className="h-full w-full object-cover"
                  priority
                />
              </span>
              <span className="hidden h-6 w-px bg-white/15 sm:block" />
              <span className="min-w-0 font-[var(--font-poppins)] text-base font-semibold tracking-[0.22em] text-white sm:text-lg xl:text-xl">
                {siteMeta.shortName}
              </span>
            </Link>

            <nav className="hidden items-center gap-7 xl:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-slate-300 transition hover:text-gold"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white xl:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-label="Toggle menu"
            >
              <span className="flex flex-col gap-[4px]">
                <span className="block h-[2px] w-5 rounded-full bg-current" />
                <span className="block h-[2px] w-5 rounded-full bg-current" />
                <span className="block h-[2px] w-5 rounded-full bg-current" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="section-shell mt-3 xl:hidden"
          >
            <nav className="rounded-[28px] border border-white/10 bg-[#0b111a]/92 p-3 backdrop-blur-2xl">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-2xl px-4 py-3 text-base text-slate-200 transition hover:bg-white/[0.05] hover:text-gold"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}