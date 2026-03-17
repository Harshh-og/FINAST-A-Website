import { onlineEvents, pageCopy, scheduleMoments, venueSchedule } from "@/lib/data";

export function ScheduleBoard() {
  return (
    <div className="section-shell section-grid">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {scheduleMoments.map((moment) => (
          <div key={moment.title} className="panel p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-ember">{moment.time}</p>
            <h3 className="mt-3 font-[var(--font-poppins)] text-xl font-semibold leading-tight text-navy">{moment.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{moment.note}</p>
          </div>
        ))}
      </div>

      <div className="panel overflow-hidden p-0">
        <div className="border-b border-black/5 px-6 py-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ember">Venue-wise Schedule</p>
          <h3 className="mt-3 font-[var(--font-poppins)] text-3xl font-semibold leading-tight text-navy">
            One day on-campus running order
          </h3>
        </div>

        <div className="grid gap-px bg-black/5 xl:grid-cols-3">
          {venueSchedule.map((venue) => (
            <section key={venue.venue} className="min-w-0 bg-[rgba(255,255,255,0.55)] p-5 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ember">{venue.venue}</p>
              <div className="mt-5 space-y-4">
                {venue.sessions.map((session) => (
                  <article
                    key={`${venue.venue}-${session.event}`}
                    className="rounded-[24px] border border-black/5 bg-white/70 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
                  >
                    <h4 className="font-[var(--font-poppins)] text-lg font-semibold leading-tight text-navy">{session.event}</h4>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-[18px] bg-mist px-4 py-3 text-sm text-slate-600">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Start</span>
                        <span className="mt-1 block">{session.start}</span>
                      </div>
                      <div className="rounded-[18px] bg-mist px-4 py-3 text-sm text-slate-600">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">End</span>
                        <span className="mt-1 block">{session.end}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="panel p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ember">Online Events</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {onlineEvents.map((event) => (
              <div key={event.name} className="rounded-[24px] border border-black/5 bg-white/60 p-5">
                <h4 className="font-[var(--font-poppins)] text-lg font-semibold leading-tight text-navy">{event.name}</h4>
                <p className="mt-2 text-sm uppercase tracking-[0.18em] text-slate-500">{event.category}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 text-white backdrop-blur-xl sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Day Note</p>
          <h3 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold leading-tight">
            {pageCopy.schedule.dayNoteTitle}
          </h3>
          <p className="mt-5 text-base leading-8 text-slate-300">{pageCopy.schedule.dayNoteDescription}</p>
        </div>
      </div>
    </div>
  );
}
