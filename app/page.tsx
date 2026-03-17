import { AnimatedSection } from "@/components/AnimatedSection";
import { BankSection } from "@/components/BankSection";
import { BrandAssetStrip } from "@/components/BrandAssetStrip";
import { CommitteeSection } from "@/components/CommitteeSection";
import { CounterSection } from "@/components/CounterSection";
import { CTASection } from "@/components/CTASection";
import { EventGallery } from "@/components/EventGallery";
import { EventHighlights } from "@/components/EventHighlights";
import { HeroSection } from "@/components/HeroSection";
import { LeadershipSection } from "@/components/LeadershipSection";
import { SponsorSlider } from "@/components/SponsorSlider";
import { institutionStory, pageCopy, siteMeta } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <div className="pb-4 pt-6 sm:pb-6 sm:pt-8 lg:pb-8 lg:pt-12">
        <AnimatedSection>
          <BrandAssetStrip />
        </AnimatedSection>
      </div>

      <div className="pb-10 pt-3 sm:pb-12 lg:pb-14 lg:pt-4">
        <AnimatedSection>
          <CounterSection />
        </AnimatedSection>
      </div>

      <div className="section-shell pb-12 lg:pb-16">
        <div className="section-grid-split">
          <AnimatedSection className="panel p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-ember">About {siteMeta.shortName}</p>
            <h2 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold leading-tight text-navy sm:text-4xl">
              An academic fest for minds that think beyond the obvious
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-700">{institutionStory.about}</p>
            <p className="mt-5 text-base leading-8 text-slate-700">{institutionStory.importance}</p>
          </AnimatedSection>

          <AnimatedSection delay={0.08} className="panel p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-ember">Why it matters</p>
            <div className="mt-5 space-y-5 text-base leading-8 text-slate-700">
              <p>{institutionStory.benefits}</p>
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                {institutionStory.benefitPoints.map((item) => (
                  <div key={item} className="rounded-[24px] border border-black/5 bg-white/65 p-4 text-sm leading-7 text-slate-700">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      <div className="pb-12 lg:pb-16">
        <AnimatedSection>
          <BankSection />
        </AnimatedSection>
      </div>

      <div className="section-shell pb-12 lg:pb-16">
        <div className="section-grid-split">
          <AnimatedSection className="rounded-[32px] border border-white/10 bg-white/[0.04] p-8 text-white backdrop-blur-xl sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">THK Jain College</p>
            <h2 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold leading-tight sm:text-4xl">
              A legacy of learning, values, and opportunity
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-300">{institutionStory.thk}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {institutionStory.thkHighlights.map((detail) => (
                <div key={detail} className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                  <p className="text-sm leading-7 text-slate-400">{detail}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.08} className="h-full">
            <EventHighlights />
          </AnimatedSection>
        </div>
      </div>

      <div className="pb-12 lg:pb-16">
        <AnimatedSection>
          <EventGallery />
        </AnimatedSection>
      </div>

      <div className="pb-12 lg:pb-16">
        <AnimatedSection>
          <LeadershipSection />
        </AnimatedSection>
      </div>

      <div className="section-shell pb-12 lg:pb-16">
        <AnimatedSection className="space-y-8 rounded-[34px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl sm:p-10">
          <div className="section-copy">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Sponsors</p>
            <h2 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold leading-tight text-white sm:text-4xl">
              {pageCopy.sponsors.homeTitle}
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">
              {pageCopy.sponsors.homeDescription}
            </p>
          </div>
          <SponsorSlider />
        </AnimatedSection>
      </div>

      <div className="pb-12 lg:pb-16">
        <AnimatedSection>
          <CommitteeSection />
        </AnimatedSection>
      </div>

      <div className="pb-14 lg:pb-20">
        <AnimatedSection>
          <CTASection />
        </AnimatedSection>
      </div>
    </>
  );
}
