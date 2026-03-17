import { sponsorTiers, siteMeta } from "@/lib/data";

export function SponsorGrid() {
  return (
    <div className="grid gap-8">
      {sponsorTiers.map((tier) => (
        <div key={tier.tier} className="panel p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-ember">{tier.tier}</p>
              <h3 className="mt-3 font-[var(--font-poppins)] text-2xl font-semibold text-navy">
                Organisations supporting {siteMeta.shortName} 2026
              </h3>
            </div>
            <div className="grid flex-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {tier.sponsors.map((sponsor) => (
                <div
                  key={sponsor.name}
                  className="rounded-[26px] border border-black/5 bg-white/60 p-5 text-center shadow-[0_12px_40px_rgba(0,0,0,0.06)]"
                >
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] bg-navy text-2xl font-semibold text-gold">
                    {sponsor.mark}
                  </div>
                  <p className="mt-4 font-[var(--font-poppins)] text-base font-medium text-navy">{sponsor.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
