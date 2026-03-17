"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/data";

function CounterCard({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [displayValue, setDisplayValue] = useState(0);

  useMotionValueEvent(rounded, "change", (latest) => {
    setDisplayValue(latest);
  });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, { duration: 1.4, ease: "easeOut" });
    return () => controls.stop();
  }, [count, inView, value]);

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -8 }}
      className="panel relative overflow-hidden p-8 text-center transition-shadow duration-300 hover:shadow-glow"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#1A6B55,#C8A96A,#A7562C)]" />
      <motion.p className="font-[var(--font-poppins)] text-4xl font-semibold text-navy sm:text-5xl">
        {displayValue}
        {suffix}
      </motion.p>
      <p className="mt-3 text-sm uppercase tracking-[0.24em] text-slate-500">{label}</p>
    </motion.div>
  );
}

export function CounterSection() {
  return (
    <div className="section-shell grid gap-5 md:grid-cols-3">
      {stats.map((stat) => (
        <CounterCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}