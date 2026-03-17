import { homeGallery, pageCopy } from "@/lib/data";
import { ImageSlot } from "@/components/ImageSlot";

export function EventGallery() {
  return (
    <div className="section-shell space-y-8 sm:space-y-10">
      <div className="section-copy">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Event Gallery</p>
        <h2 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold leading-tight text-white sm:text-4xl">
          {pageCopy.gallery.title}
        </h2>
        <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">
          {pageCopy.gallery.description}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {homeGallery.map((image) => (
          <div
            key={image.src}
            className="min-w-0 rounded-[30px] border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-gold/30"
          >
            <ImageSlot src={image.src} alt={image.alt} title={image.title} note={image.note} ratio="aspect-[4/3]" dark />
          </div>
        ))}
      </div>
    </div>
  );
}
