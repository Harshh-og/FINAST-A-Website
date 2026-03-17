import { notFound } from "next/navigation";
import { EventDetails } from "@/components/EventDetails";
import { PageHero } from "@/components/PageHero";
import { events } from "@/lib/data";

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);

  if (!event) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow="Event Details"
        title={event.name}
        description={event.shortDescription}
      />
      <EventDetails event={event} />
    </>
  );
}
