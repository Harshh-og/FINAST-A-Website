import { brandAssets } from "@/lib/data";
import { ImageSlot } from "@/components/ImageSlot";

export function BrandAssetStrip() {
  return (
    <div className="section-shell grid items-end gap-6 xl:grid-cols-[0.86fr_1.14fr] xl:gap-8">
      <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-7 text-white backdrop-blur-xl sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">The Institutions Behind FINAST₹A</p>
        <h2 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold leading-tight sm:text-4xl">
          Three identities that shape the FINAST₹A experience
        </h2>
        <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">
          From the academic legacy of THK Jain College to the strategic ecosystem of FINSTER BANK and the vision behind
          FINAST₹A, these identities represent the foundations that shape the fest.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {brandAssets.map((asset) => (
          <div
            key={asset.title}
            className="rounded-[30px] border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-gold/35"
          >
            <ImageSlot src={asset.image} alt={asset.title} title={asset.title} note={asset.note} ratio="aspect-[5/4]" dark />
          </div>
        ))}
      </div>
    </div>
  );
}
