import { AnimatedSection } from "@/components/AnimatedSection";
import { LeadershipSection } from "@/components/LeadershipSection";
import { PageHero } from "@/components/PageHero";
import { institutionStory, pageCopy } from "@/lib/data";

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title={pageCopy.about.title} description={pageCopy.about.description} />

      <div className="section-shell section-space grid gap-8 lg:grid-cols-[1fr_0.95fr]">
        <AnimatedSection className="panel p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-ember">About FINAST₹A</p>
          <h2 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold text-navy sm:text-4xl">
            {pageCopy.about.reasonTitle}
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-700">{institutionStory.about}</p>
          <p className="mt-5 text-base leading-8 text-slate-700">{institutionStory.importance}</p>
        </AnimatedSection>

        <AnimatedSection
          delay={0.08}
          className="rounded-[32px] border border-white/10 bg-white/[0.04] p-8 text-white backdrop-blur-xl sm:p-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">About THK Jain College</p>
          <h2 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold leading-tight sm:text-4xl">
            {pageCopy.about.contextTitle}
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-300">{institutionStory.thk}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {institutionStory.thkHighlights.map((item) => (
              <div key={item} className="rounded-[24px] border border-white/10 bg-black/20 p-4 text-sm leading-7 text-slate-300">
                {item}
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>

      <div className="section-shell section-space pt-0">
        <AnimatedSection className="space-y-8 rounded-[34px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl sm:space-y-10 sm:p-10">
          <div className="section-copy">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">{pageCopy.about.journeyEyebrow}</p>
            <h2 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold leading-tight text-white sm:text-4xl">
              {pageCopy.about.journeyTitle}
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">{pageCopy.about.journeyDescription}</p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
            {institutionStory.journey.map((milestone) => (
              <article
                key={milestone.year}
                className="rounded-[28px] border border-white/10 bg-black/20 p-6 text-white backdrop-blur-xl"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">{milestone.year}</p>
                <h3 className="mt-4 font-[var(--font-poppins)] text-2xl font-semibold leading-tight">{milestone.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{milestone.detail}</p>
              </article>
            ))}
          </div>
        </AnimatedSection>
      </div>

      <div className="section-space pt-0">
        <AnimatedSection>
          <LeadershipSection />
        </AnimatedSection>
      </div>
    </>
  );
}
