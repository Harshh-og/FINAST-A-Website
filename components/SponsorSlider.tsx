"use client";

import { sponsorLogos } from "@/lib/data";

export function SponsorSlider() {
  const items = [...sponsorLogos, ...sponsorLogos];

  return (
    <div className="overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03] py-6 backdrop-blur-xl">
      <div className="group flex w-max animate-marquee gap-4 px-4 hover:[animation-play-state:paused]">
        {items.map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="flex min-w-[190px] flex-col items-center gap-4 rounded-[28px] border border-white/10 bg-black/20 px-6 py-6 text-center"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-[24px] border border-gold/30 bg-[radial-gradient(circle_at_top,rgba(200,169,106,0.28),rgba(255,255,255,0.04))] font-[var(--font-poppins)] text-2xl font-semibold text-white shadow-glow">
              {logo.mark}
            </div>
            <p className="text-sm font-medium leading-6 text-slate-200">{logo.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
