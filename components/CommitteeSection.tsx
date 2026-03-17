import { organisingCommittee, siteMeta } from "@/lib/data";
import { ImageSlot } from "@/components/ImageSlot";

export function CommitteeSection() {
  return (
    <div className="section-shell space-y-8 sm:space-y-10">
      <div className="section-copy">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Organising Committee</p>
        <h2 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold leading-tight text-white sm:text-4xl">
          The student team shaping the day from registration to execution
        </h2>
        <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">
          {siteMeta.shortName} runs through department-led execution. Every department now uses the same portrait grid,
          including Security, so the section feels consistent and properly weighted across every screen size.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {organisingCommittee.map((department) => {
          const isSingleMember = department.members.length === 1;

          return (
            <section
              key={department.department}
              className="flex h-full min-w-0 flex-col rounded-[30px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-gold/25 sm:p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">{department.department}</p>
              <div className={`mt-5 grid gap-4 ${isSingleMember ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-2"}`}>
                {department.members.map((member) => (
                  <div
                    key={`${department.department}-${member.name}`}
                    className={`rounded-[24px] border border-white/8 bg-black/20 p-4 transition duration-300 hover:border-gold/25 ${isSingleMember ? "sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-0.5rem)]" : ""}`}
                  >
                    <ImageSlot src={member.image} alt={`${member.name} image slot`} ratio="aspect-[1/1]" dark />
                    <div className="mt-4 text-center">
                      <p className="font-[var(--font-poppins)] text-base font-medium text-white">{member.name}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">{member.designation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
