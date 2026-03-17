import { AnimatedSection } from "@/components/AnimatedSection";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { contactDirectory, siteMeta } from "@/lib/data";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={`Reach the ${siteMeta.shortName} team for registrations, partnerships, and event queries`}
        description="Use the contact details below for direct coordination with the convenor and PR team, or send a message through the form."
      />
      <div className="section-shell section-space grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <AnimatedSection className="panel p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-ember">Direct Contacts</p>
          <div className="mt-6 space-y-6 text-sm leading-8 text-slate-700">
            {contactDirectory.map((person) => (
              <div key={person.email} className="rounded-[24px] border border-black/5 bg-white/60 p-5">
                <p className="font-[var(--font-poppins)] text-lg font-semibold text-navy">{person.role} - {person.name}</p>
                <p>{person.phone}</p>
                <a href={`mailto:${person.email}`} className="text-ember transition hover:text-navy">
                  {person.email}
                </a>
              </div>
            ))}
            <p>
              <span className="font-semibold text-navy">Instagram:</span> {siteMeta.instagram}
            </p>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.08}>
          <ContactForm />
        </AnimatedSection>
      </div>
    </>
  );
}
