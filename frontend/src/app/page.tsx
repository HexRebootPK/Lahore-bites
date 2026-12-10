import Image from "next/image";
import Link from "next/link";
import { PopularDishes } from "@/components/PopularDishes";
import { ABOUT_IMAGE, HERO_IMAGE } from "@/lib/menu-data";
import { SITE, whatsappLink } from "@/lib/site";

const STEPS = [
  {
    number: "1",
    title: "Pick a dish",
    text: "Browse BBQ, karahi, biryani, fast food, and dessert.",
  },
  {
    number: "2",
    title: "Send it on WhatsApp",
    text: "Each plate has an order button with the name and price already written.",
  },
  {
    number: "3",
    title: "We confirm",
    text: "The kitchen replies on chat, then fires the order.",
  },
];

export default function HomePage() {
  return (
    <div>
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end">
        <Image
          src={HERO_IMAGE}
          alt="Charcoal grilled meat"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/25" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-16 pb-12">
          <p className="text-xs font-semibold tracking-[0.22em] text-ember uppercase">
            Gulberg, Lahore
          </p>
          <h1 className="mt-3 max-w-xl font-display text-6xl leading-[0.9] sm:text-7xl">
            Lahore-Bites
          </h1>
          <p lang="ur" className="mt-3 font-urdu text-2xl leading-loose text-ember">
            لاہور کا اصل ذائقہ
          </p>
          <p className="mt-3 max-w-md text-lg leading-7 text-foreground/90">
            Charcoal BBQ, karahi, and dum biryani, cooked the way Lahore eats at home.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/menu"
              className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3.5 text-base font-semibold text-ink"
            >
              See the menu
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-base font-semibold"
            >
              Order on WhatsApp
            </a>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-2 text-center">
            {[
              ["Charcoal", "grill"],
              ["Till 1 AM", "open"],
              ["Gulberg", "MM Alam"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl bg-ink/55 px-2 py-3 backdrop-blur-sm">
                <dt className="font-display text-lg leading-none sm:text-2xl">{value}</dt>
                <dd className="mt-1 text-[11px] tracking-wide text-muted uppercase">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">Popular</p>
        <h2 className="mt-2 font-display text-4xl">Ordered again and again</h2>
        <p className="mt-2 max-w-md text-muted">
          Swipe the plates people ask for by name. Prices are in Pakistani rupees.
        </p>
        <div className="mt-6">
          <PopularDishes />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-4 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
          <Image
            src={ABOUT_IMAGE}
            alt="The dining room at Lahore-Bites"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">About</p>
          <h2 className="mt-2 font-display text-4xl leading-tight">
            A grill, a karahi, and recipes from the Walled City
          </h2>
          <p className="mt-4 leading-7 text-muted">
            Lahore-Bites started with one karahi pan and a charcoal grill. The room is on MM Alam
            Road now, but the recipes are still the ones cooked at home: yogurt-marinated tikka,
            tomato karahi finished with ginger, and biryani steamed under a sealed lid.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-full border border-white/15 px-5 py-3 font-semibold"
          >
            Find us
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-display text-4xl">Order in three taps</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.number} className="rounded-3xl border border-white/10 bg-card p-5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand font-display text-lg text-ink">
                {step.number}
              </span>
              <h3 className="mt-4 font-display text-2xl">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-4">
        <div className="rounded-3xl bg-brand px-5 py-8 text-ink sm:px-8">
          <h2 className="font-display text-4xl">Tonight on MM Alam Road</h2>
          <p className="mt-2 max-w-lg leading-7">{SITE.address}</p>
          <p className="mt-1">{SITE.hours}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/reservation"
              className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3.5 font-semibold text-foreground"
            >
              Reserve a table
            </Link>
            <a
              href={`tel:${SITE.phoneTel}`}
              className="inline-flex items-center justify-center rounded-full border border-ink/20 px-6 py-3.5 font-semibold"
            >
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
