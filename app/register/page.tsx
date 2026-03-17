import { AnimatedSection } from "@/components/AnimatedSection";
import { RegisterTabs } from "@/components/RegisterTabs";
import { PageHero } from "@/components/PageHero";
import { pageCopy } from "@/lib/data";

export default function RegisterPage() {
  return (
    <>
      <PageHero
        eyebrow="Register"
        title={pageCopy.register.title}
        description={pageCopy.register.description}
      />
      <div className="section-shell section-space">
        <AnimatedSection>
          <RegisterTabs />
        </AnimatedSection>
      </div>
    </>
  );
}
