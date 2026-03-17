import { siteMeta } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-hero-grid py-28 text-white sm:py-32">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,18,0.1),rgba(7,11,18,0.56))]" />
      <div className="absolute -left-10 top-24 h-48 w-48 rounded-full bg-[#1A6B55]/16 blur-3xl" />
      <div className="absolute right-0 top-20 h-56 w-56 rounded-full bg-[#A7562C]/14 blur-3xl" />

      <div className="section-shell relative">
        <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="surface-dark px-7 py-8 sm:px-10 sm:py-10">
            <SectionHeading eyebrow={eyebrow} title={title} description={description} theme="dark" />
          </div>

          <div className="surface-dark px-7 py-8 sm:px-8 sm:py-10">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">At a Glance</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Host", siteMeta.host],
                ["Format", "One-day inter-college experience"],
                ["Focus", "Strategy, finance, commerce, and creativity"],
                ["Identity", siteMeta.theme],
              ].map(([label, value]) => (
                <div key={label} className="surface-dark-inset p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">{label}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-200">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
