import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2">
        <div>
          <p className="font-display text-2xl">Lahore-Bites</p>
          <p lang="ur" className="mt-2 font-urdu text-xl leading-loose text-ember">
            لاہور کا اصل ذائقہ
          </p>
          <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{SITE.address}</p>
        </div>
        <div className="text-sm leading-7 text-muted sm:text-right">
          <p>{SITE.hours}</p>
          <p>
            <a className="text-foreground" href={`tel:${SITE.phoneTel}`}>
              {SITE.phoneDisplay}
            </a>
          </p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 sm:justify-end">
            <Link href="/menu">Menu</Link>
            <Link href="/reservation">Reserve</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/admin">Admin</Link>
          </p>
        </div>
      </div>
      <p className="px-4 pb-8 text-center text-xs text-muted">
        Lahore-Bites, Gulberg III. Food photos from Unsplash.
      </p>
    </footer>
  );
}
