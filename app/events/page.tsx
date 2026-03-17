import { EventCard } from "@/components/EventCard";
import { PageHero } from "@/components/PageHero";
import { events, pageCopy } from "@/lib/data";

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Events"
        title={pageCopy.events.title}
        description={pageCopy.events.description}
      />

      <div className="section-shell section-space">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {events.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </div>
      </div>
    </>
  );
}
