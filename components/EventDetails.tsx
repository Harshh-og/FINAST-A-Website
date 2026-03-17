import Link from "next/link";
import { EventItem } from "@/lib/types";
import { SectionHeading } from "@/components/SectionHeading";

export function EventDetails({ event }: { event: EventItem }) {
  return (
    <div className="section-shell section-space grid gap-8 lg:gap-10">
      <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="surface-dark p-8 sm:p-10">
          <SectionHeading eyebrow="Event Overview" title={event.name} description={event.overview} theme="dark" />
        </div>

        <div className="surface-paper p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ember">Event Snapshot</p>
          <div className="mt-6 grid gap-4">
            {[
              ["Team Size", event.teamSize],
              ["Event Type", event.type],
            ].map(([label, value]) => (
              <div key={label} className="surface-paper-inset p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">{label}</p>
                <p className="mt-2 font-[var(--font-poppins)] text-xl font-semibold text-navy">{value}</p>
              </div>
            ))}
          </div>
          <Link
            href="/register"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-navy px-6 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-white transition hover:-translate-y-1 hover:shadow-glow"
          >
            Register
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.94fr_1.06fr]">
        <div className="surface-paper p-8 sm:p-10">
          <SectionHeading eyebrow="Rules" title="What teams need to follow" theme="light" />
          <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-700">
            {event.rules.map((rule) => (
              <li key={rule} className="surface-paper-inset px-4 py-4">
                {rule}
              </li>
            ))}
          </ul>
        </div>

        <div className="surface-dark p-8 sm:p-10">
          <SectionHeading eyebrow="Round Structure" title="How the event unfolds" theme="dark" />
          <div className="relative mt-8 space-y-6 before:absolute before:left-3 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-white/15">
            {event.rounds.map((round) => (
              <div key={round.title} className="relative pl-10">
                <div className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold text-[10px] font-semibold text-navy">
                  {round.title.replace("Round ", "")}
                </div>
                <h3 className="font-[var(--font-poppins)] text-xl font-semibold text-white">{round.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{round.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="surface-paper p-8 sm:p-10">
        <SectionHeading eyebrow="Judging Criteria" title="What the jury looks for" theme="light" />
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {event.judgingCriteria.map((criterion) => (
            <div key={criterion.label} className="surface-paper-inset p-5">
              <p className="font-[var(--font-poppins)] text-xl font-semibold text-navy">{criterion.label}</p>
              <p className="mt-3 text-sm uppercase tracking-[0.2em] text-ember">{criterion.score}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
