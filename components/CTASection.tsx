import Link from "next/link";
import { pageCopy } from "@/lib/data";

export function CTASection() {
  return (
    <div className="section-shell">
      <div className="overflow-hidden rounded-[38px] border border-white/10 bg-[linear-gradient(135deg,#111724_0%,#0b1119_48%,#151d2b_100%)] px-6 py-12 text-white shadow-soft sm:px-10 lg:px-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.34em] text-gold">{pageCopy.cta.eyebrow}</p>
            <h3 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold sm:text-4xl">{pageCopy.cta.title}</h3>
            <p className="mt-4 text-base leading-8 text-slate-300">{pageCopy.cta.description}</p>
          </div>
          <Link
            href="/register"
            className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-navy transition duration-300 hover:-translate-y-1 hover:shadow-glow"
          >
            {pageCopy.cta.buttonLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
