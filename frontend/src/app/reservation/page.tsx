import type { Metadata } from "next";
import { ReservationForm } from "@/components/ReservationForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reserve a table",
  description: "Request a table at Lahore-Bites on MM Alam Road, Gulberg.",
};

export default function ReservationPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-[1.1fr_0.9fr] md:items-start">
      <div>
        <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">Reserve</p>
        <h1 className="mt-2 font-display text-5xl leading-none">Hold a table</h1>
        <p className="mt-3 max-w-md leading-7 text-muted">
          Tell us when you are coming. We save the request and call you to confirm. For a same-day
          table, calling is faster.
        </p>
        <div className="mt-6">
          <ReservationForm />
        </div>
      </div>
      <aside className="rounded-3xl border border-white/10 bg-card p-5">
        <h2 className="font-display text-2xl">Before you come</h2>
        <dl className="mt-4 space-y-3 text-sm leading-6">
          <div>
            <dt className="text-muted">Hours</dt>
            <dd>{SITE.hours}</dd>
          </div>
          <div>
            <dt className="text-muted">Address</dt>
            <dd>{SITE.address}</dd>
          </div>
          <div>
            <dt className="text-muted">Phone</dt>
            <dd>
              <a href={`tel:${SITE.phoneTel}`} className="font-semibold text-brand">
                {SITE.phoneDisplay}
              </a>
            </dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}
