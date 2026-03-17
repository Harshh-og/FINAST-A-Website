import Image from "next/image";
import { highlightImages, pageCopy } from "@/lib/data";

export function EventHighlights() {
  const cards = [
    {
      image: highlightImages[0],
      title: "Case rooms with real pressure",
      detail: "Purpose-built spaces where students must respond to information quickly, work through pressure, and defend their thinking with clarity.",
    },
    {
      image: highlightImages[1],
      title: "Structured challenges and sharp judging",
      detail: "Competitive formats designed to test analysis, strategic judgement, and the discipline to present a coherent answer under review.",
    },
    {
      image: highlightImages[2],
      title: "Creativity with business purpose",
      detail: "Events where branding, entrepreneurship, communication, and design must stay grounded in usable business logic.",
    },
    {
      image: highlightImages[3],
      title: "A focused, high-energy format",
      detail: "A one-day structure that keeps the campus active, the pace intentional, and each room connected to the larger FINAST₹A experience.",
    },
  ];

  return (
    <div className="space-y-8 sm:space-y-10">
      <div className="section-copy">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Visual Language</p>
        <h2 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold leading-tight text-white sm:text-4xl">
          {pageCopy.spaces.title}
        </h2>
        <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">
          {pageCopy.spaces.description}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {cards.map((card) => (
          <article
            key={card.title}
            className="group flex h-full min-w-0 flex-col rounded-[30px] border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-gold/30"
          >
            <div className="overflow-hidden rounded-[24px] border border-white/10 bg-[#09131d]">
              <Image
                src={card.image}
                alt={card.title}
                width={900}
                height={1100}
                className="h-[240px] w-full object-cover transition duration-500 group-hover:scale-[1.04] sm:h-[260px]"
                sizes="(max-width: 640px) 100vw, 50vw"
                loading="lazy"
              />
            </div>
            <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-4">
              <p className="font-[var(--font-poppins)] text-xl leading-7 text-white">{card.title}</p>
              <p className="mt-3 flex-1 text-sm leading-7 text-slate-300">{card.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
