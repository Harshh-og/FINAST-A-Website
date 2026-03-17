import { events } from "@/lib/data";

export function EventRibbon() {
  const offlineEvents = events.filter((event) => event.type === "Offline").map((event) => event.name);
  const ribbonItems = [...offlineEvents, ...offlineEvents];

  return (
    <div className="ribbon-shell overflow-hidden py-3">
      <div className="group flex w-max animate-marquee gap-3 px-4 hover:[animation-play-state:paused]">
        {ribbonItems.map((event, index) => (
          <div
            key={`${event}-${index}`}
            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-slate-300 sm:text-sm"
          >
            {event}
          </div>
        ))}
      </div>
    </div>
  );
}
