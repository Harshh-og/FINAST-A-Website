import { AnimatedSection } from "@/components/AnimatedSection";
import { PageHero } from "@/components/PageHero";
import { SponsorGrid } from "@/components/SponsorGrid";
import { pageCopy } from "@/lib/data";

export default function SponsorsPage() {
  return (
    <>
      <PageHero eyebrow="Sponsors" title={pageCopy.sponsors.title} description={pageCopy.sponsors.description} />
      <div className="section-shell section-space">
        <AnimatedSection>
          <SponsorGrid />
        </AnimatedSection>
      </div>
    </>
  );
}
