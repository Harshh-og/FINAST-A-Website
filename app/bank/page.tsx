import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ImageSlot } from "@/components/ImageSlot";
import { PageHero } from "@/components/PageHero";
import {
  bankDonts,
  bankFeatures,
  bankMechanics,
  bankMeta,
  bankRules,
  bankStarEvents,
  bankStory,
  brandAssets,
} from "@/lib/data";

export default function BankPage() {
  const bankLogo = brandAssets[2];

  return (
    <>
      <PageHero
        eyebrow="Bank"
        title={bankMeta.name}
        description={bankMeta.summary}
      />

      <div className="section-shell section-space grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <AnimatedSection>
          <ImageSlot
            src={bankLogo.image}
            alt={bankLogo.title}
            title={bankLogo.title}
            note={bankLogo.note}
            ratio="aspect-[16/10]"
            dark
          />
        </AnimatedSection>

        <AnimatedSection delay={0.08} className="panel p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-ember">About the System</p>
          <h2 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold leading-tight text-navy sm:text-4xl">
            A student-built bank inside the fest ecosystem
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-700">{bankStory.intro}</p>
          <p className="mt-5 text-base leading-8 text-slate-700">{bankStory.history}</p>
          <p className="mt-5 text-base leading-8 text-slate-700">{bankStory.uniqueness}</p>
        </AnimatedSection>
      </div>

      <div className="section-shell section-space pt-0">
        <AnimatedSection className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {bankMechanics.map((item) => (
            <article key={item.title} className="rounded-[30px] border border-white/10 bg-white/[0.04] p-7 text-white backdrop-blur-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Mechanic</p>
              <h3 className="mt-4 font-[var(--font-poppins)] text-2xl font-semibold">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">{item.detail}</p>
            </article>
          ))}
        </AnimatedSection>
      </div>

      <div className="section-shell section-space pt-0 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <AnimatedSection className="panel p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-ember">Features</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {bankFeatures.map((feature) => (
              <div key={feature} className="rounded-[24px] border border-black/5 bg-white/70 p-4 text-sm leading-7 text-slate-700">
                {feature}
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.08} className="rounded-[32px] border border-white/10 bg-white/[0.04] p-8 text-white backdrop-blur-xl sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Star Investment Events</p>
          <p className="mt-5 text-base leading-8 text-slate-300">
            Surplus from the bank can be directed by the CR into designated star events to attempt portfolio growth through sharper judgement and better timing.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {bankStarEvents.map((event) => (
              <Link
                key={event}
                href={event === "Auction" ? "/events/auction" : "/events/trading-simulation"}
                className="rounded-full border border-white/10 bg-black/20 px-4 py-3 text-sm uppercase tracking-[0.18em] text-slate-200 transition hover:border-gold hover:text-gold"
              >
                {event}
              </Link>
            ))}
          </div>
          <p className="mt-6 text-base leading-8 text-slate-300">
            The Best College Representative title goes to the CR with the most profitable bank account by the end of the day.
          </p>
        </AnimatedSection>
      </div>

      <div className="section-shell section-space pt-0 grid gap-6 lg:grid-cols-2">
        <AnimatedSection className="panel p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-ember">Rules</p>
          <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-700">
            {bankRules.map((rule) => (
              <li key={rule} className="rounded-[24px] border border-black/5 bg-white/70 px-4 py-4">
                {rule}
              </li>
            ))}
          </ul>
        </AnimatedSection>

        <AnimatedSection delay={0.08} className="rounded-[32px] border border-white/10 bg-white/[0.04] p-8 text-white backdrop-blur-xl sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">{"Don'ts"}</p>
          <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
            {bankDonts.map((item) => (
              <li key={item} className="rounded-[24px] border border-white/10 bg-black/20 px-4 py-4">
                {item}
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </div>
    </>
  );
}

