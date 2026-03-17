import Link from "next/link";
import { contactDirectory, events, siteMeta } from "@/lib/data";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/bank", label: "Bank" },
  { href: "/events", label: "Events" },
  { href: "/schedule", label: "Schedule" },
  { href: "/register", label: "Register" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05080d] text-white">
      <div className="section-shell grid gap-12 py-14 lg:grid-cols-[1.2fr_0.8fr_1fr_1.2fr]">
        <div>
          <h3 className="font-[var(--font-poppins)] text-3xl font-semibold text-white">{siteMeta.shortName}</h3>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">{siteMeta.summary}</p>
          <p className="mt-4 text-sm uppercase tracking-[0.24em] text-gold">{siteMeta.host}</p>
        </div>

        <div>
          <h4 className="font-[var(--font-poppins)] text-lg font-semibold text-white">Quick Links</h4>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-gold">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-[var(--font-poppins)] text-lg font-semibold text-white">Events</h4>
          <div className="mt-4 grid gap-3 text-sm text-slate-400">
            {events.filter((event) => event.type === "Offline").map((event) => (
              <Link key={event.slug} href={`/events/${event.slug}`} className="transition hover:text-gold">
                {event.name}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-[var(--font-poppins)] text-lg font-semibold text-white">Contact</h4>
          <div className="mt-4 space-y-5 text-sm leading-7 text-slate-400">
            {contactDirectory.map((person) => (
              <div key={person.email}>
                <p className="font-medium text-white">{person.role} - {person.name}</p>
                <p>{person.phone}</p>
                <a href={`mailto:${person.email}`} className="transition hover:text-gold">
                  {person.email}
                </a>
              </div>
            ))}
            <p>{siteMeta.instagram}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-gold/80">Page Developed by HARSH BINANI</p>
        <p className="mt-2 text-sm text-slate-500">© 2026 {siteMeta.shortName} - {siteMeta.host}</p>
      </div>
    </footer>
  );
}
