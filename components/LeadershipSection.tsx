import { leadershipMessages, pageCopy, siteMeta } from "@/lib/data";
import { ImageSlot } from "@/components/ImageSlot";

export function LeadershipSection() {
  return (
    <div className="section-shell space-y-8 sm:space-y-10">
      <div className="section-copy">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Voices Behind {siteMeta.shortName}</p>
        <h2 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold leading-tight text-white sm:text-4xl">
          {pageCopy.leadership.title}
        </h2>
        <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">
          {pageCopy.leadership.description}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {leadershipMessages.map((person) => (
          <article
            key={person.name}
            className="group flex h-full min-w-0 flex-col rounded-[30px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-gold/25 sm:p-6"
          >
            <ImageSlot src={person.image} alt={`${person.name} portrait slot`} ratio="aspect-[4/5]" dark />
            <div className="mt-5 flex flex-1 flex-col">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">{person.role}</p>
              <h3 className="mt-3 font-[var(--font-poppins)] text-xl font-semibold leading-tight text-white">{person.name}</h3>
              <p className="mt-4 flex-1 text-sm leading-7 text-slate-300">{person.note}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
