import Link from "next/link";
import { bankFeatures, bankMechanics, bankMeta, bankStarEvents, brandAssets } from "@/lib/data";
import { ImageSlot } from "@/components/ImageSlot";

export function BankSection() {
  const bankLogo = brandAssets[2];

  return (
    <div className="section-shell grid items-stretch gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="flex h-full flex-col">
        <div className="flex h-full flex-col rounded-[32px] border border-white/10 bg-white/[0.04] p-8 text-white backdrop-blur-xl sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">FINSTER BANK</p>
          <h2 className="mt-4 font-[var(--font-poppins)] text-3xl font-semibold leading-tight sm:text-4xl">
            The financial engine of FINAST₹A
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-300">{bankMeta.summary}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {bankMechanics.slice(0, 4).map((item) => (
              <div key={item.title} className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                <p className="font-[var(--font-poppins)] text-lg font-semibold text-white">{item.title}</p>
                <p className="mt-3 text-sm leading-7 text-slate-400">{item.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:mt-auto sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">Star Events for Investment</p>
              <p className="mt-2 text-base text-slate-300">{bankStarEvents.join(" / ")}</p>
            </div>
            <Link
              href="/bank"
              className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-navy transition hover:-translate-y-1 hover:shadow-glow"
            >
              Explore the Bank
            </Link>
          </div>
        </div>
      </div>

      <div className="flex h-full flex-col gap-6">
        <div className="shrink-0">
          <ImageSlot
            src={bankLogo.image}
            alt={bankLogo.title}
            title={bankLogo.title}
            note={bankLogo.note}
            ratio="aspect-[16/10]"
            dark
          />
        </div>
        <div className="panel flex flex-1 flex-col p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ember">Key Features</p>
          <div className="mt-6 grid flex-1 content-start gap-4 sm:grid-cols-2">
            {bankFeatures.slice(0, 4).map((feature) => (
              <div key={feature} className="rounded-[24px] border border-black/5 bg-white/70 p-4 text-sm leading-7 text-slate-700">
                {feature}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
