"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { EventItem } from "@/lib/types";

export function EventCard({ event }: { event: EventItem }) {
  return (
    <motion.article
      whileHover={{ y: -10 }}
      transition={{ duration: 0.25 }}
      className="surface-dark group relative flex h-full min-w-0 flex-col overflow-hidden p-6"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#1A6B55,#C8A96A,#A7562C)]" />
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-[20px] border border-white/10 bg-black/20 font-[var(--font-poppins)] text-lg font-semibold text-gold">
          {event.icon}
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">
          {event.type}
        </span>
      </div>

      <h3 className="mt-6 break-words font-[var(--font-poppins)] text-2xl font-semibold leading-tight text-white">
        {event.name}
      </h3>
      <p className="mt-4 flex-1 text-sm leading-7 text-slate-300">{event.shortDescription}</p>

      <div className="mt-6 surface-dark-inset p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">Team Size</p>
        <p className="mt-2 text-sm font-medium text-slate-100">{event.teamSize}</p>
      </div>

      <Link
        href={`/events/${event.slug}`}
        className="mt-6 inline-flex items-center justify-center rounded-full bg-gold px-5 py-3 text-center text-sm font-semibold uppercase tracking-[0.18em] text-navy transition duration-300 hover:-translate-y-1 hover:shadow-glow"
      >
        View Details
      </Link>
    </motion.article>
  );
}
