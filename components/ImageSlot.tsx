import Image from "next/image";

type ImageSlotProps = {
  src: string;
  alt: string;
  title?: string;
  note?: string;
  ratio?: string;
  dark?: boolean;
};

export function ImageSlot({
  src,
  alt,
  title,
  note,
  ratio = "aspect-[4/3]",
  dark = false,
}: ImageSlotProps) {
  return (
    <div className={`overflow-hidden rounded-[28px] border ${dark ? "border-white/10 bg-white/[0.04]" : "border-black/5 bg-white/70"}`}>
      <div className={`${ratio} overflow-hidden`}>
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={900}
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="h-full w-full object-cover"
        />
      </div>
      {title || note ? (
        <div className={`p-4 ${dark ? "text-white" : "text-navy"}`}>
          {title ? <p className="font-[var(--font-poppins)] text-base font-semibold">{title}</p> : null}
          {note ? <p className={`mt-2 text-sm leading-7 ${dark ? "text-slate-400" : "text-slate-600"}`}>{note}</p> : null}
        </div>
      ) : null}
    </div>
  );
}