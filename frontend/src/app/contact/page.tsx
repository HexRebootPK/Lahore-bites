import type { Metadata } from "next";
import { SITE, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Find Lahore-Bites on MM Alam Road, Gulberg III, Lahore.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">Contact</p>
      <h1 className="mt-2 font-display text-5xl leading-none">Come to Gulberg</h1>
      <p className="mt-3 max-w-md leading-7 text-muted">
        Shop 14 is on MM Alam Road. Call, message, or walk in between noon and 1 AM.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={`tel:${SITE.phoneTel}`}
          className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3.5 text-base font-semibold text-ink"
        >
          Call {SITE.phoneDisplay}
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3.5 text-base font-semibold"
        >
          WhatsApp the kitchen
        </a>
      </div>

      <dl className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-card p-5">
          <dt className="text-sm text-muted">Address</dt>
          <dd className="mt-1 text-lg">{SITE.address}</dd>
        </div>
        <div className="rounded-3xl border border-white/10 bg-card p-5">
          <dt className="text-sm text-muted">Hours</dt>
          <dd className="mt-1 text-lg">{SITE.hours}</dd>
          <dd className="text-sm text-muted">Last order at 12:30 AM</dd>
        </div>
      </dl>

      <div className="mt-6 overflow-hidden rounded-3xl border border-white/10">
        <iframe
          title="Lahore-Bites on Google Maps"
          src={SITE.mapSrc}
          className="h-72 w-full md:h-96"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
