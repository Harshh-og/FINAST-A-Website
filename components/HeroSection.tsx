"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { heroContent, heroHighlights, siteMeta } from "@/lib/data";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-hero-grid text-white">
      <motion.div
        aria-hidden
        className="absolute -left-24 top-16 h-64 w-64 rounded-full bg-[#1A6B55]/20 blur-3xl"
        animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute right-0 top-20 h-72 w-72 rounded-full bg-[#A7562C]/18 blur-3xl"
        animate={{ x: [0, -20, 0], y: [0, 16, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_0,transparent_56%)]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#070b12] md:h-32" />

      <div className="section-shell relative px-3 py-14 sm:px-6 sm:py-16 lg:flex lg:min-h-[84svh] lg:px-8 lg:items-center lg:py-20 xl:min-h-[88svh]">
        <div className="grid items-start gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 xl:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="max-w-[46rem]"
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-gold sm:text-sm"
            >
              THK Jain College presents
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="font-[var(--font-poppins)] text-[clamp(3.2rem,13.4vw,4.45rem)] font-semibold leading-[0.92] sm:text-6xl lg:text-7xl"
            >
              {siteMeta.shortName} 2026
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-5 max-w-[36rem] text-[clamp(1.5rem,5vw,2rem)] leading-[1.3] text-slate-200 sm:text-2xl sm:leading-8"
            >
              {siteMeta.theme}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="mt-5 max-w-[38rem] text-[1.05rem] leading-7 text-slate-300 sm:text-lg sm:leading-8"
            >
              {siteMeta.summary}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.33 }}
              className="mt-4 max-w-[42rem] text-[0.98rem] leading-7 text-slate-400 sm:text-base sm:leading-8"
            >
              {heroContent.intro}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38 }}
              className="mt-4 max-w-[42rem] text-sm font-medium leading-7 text-gold sm:text-[0.98rem]"
            >
              {heroContent.powerNote}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.44 }}
              className="mt-8 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-navy transition duration-300 hover:-translate-y-1 hover:shadow-glow"
              >
                Register Now
              </Link>
              <Link
                href="/events"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.05] px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-white transition duration-300 hover:-translate-y-1 hover:border-gold hover:text-gold"
              >
                Explore Events
              </Link>
            </motion.div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:hidden">
              {heroContent.statCards.map(([value, label], index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.52 + index * 0.07 }}
                  className="rounded-[24px] border border-white/10 bg-white/[0.05] p-4 backdrop-blur-xl"
                >
                  <p className="font-[var(--font-poppins)] text-2xl font-semibold text-white">{value}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{label}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.66 }}
              className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-10"
            >
              {heroHighlights.map((item) => (
                <div
                  key={item}
                  className="rounded-[22px] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm leading-6 text-slate-200 backdrop-blur-xl"
                >
                  {item}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.12 }}
            className="hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="panel-dark gold-ring relative overflow-hidden p-6 sm:p-8"
            >
              <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(255,255,255,0.07),transparent_45%,rgba(200,169,106,0.08))]" />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">One Day. Multiple Ways to Think.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {heroContent.statCards.map(([value, label]) => (
                    <div
                      key={label}
                      className="rounded-[24px] border border-white/10 bg-black/20 p-5 transition duration-300 hover:-translate-y-1 hover:border-gold/30"
                    >
                      <p className="font-[var(--font-poppins)] text-2xl font-semibold text-white sm:text-3xl">{value}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 space-y-3 rounded-[24px] border border-white/10 bg-black/15 p-5">
                  {heroHighlights.map((item) => (
                    <div key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-200">
                      <span className="mt-2 h-2 w-2 rounded-full bg-gold" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
