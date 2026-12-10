import Image from "next/image";
import type { MenuItem } from "@/lib/types";
import { formatRs, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function DishCard({ item }: { item: MenuItem }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-card">
      <div className="relative aspect-[4/3]">
        {item.image_url ? (
          <Image
            src={item.image_url}
            alt={item.name}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 82vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-brand/40 to-ink" />
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-foreground">
            {item.is_veg ? "Veg" : "Non-veg"}
          </span>
          {item.is_spicy ? (
            <span className="rounded-full bg-brand px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink">
              Spicy
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl leading-none">{item.name}</h3>
          <p className="shrink-0 font-display text-lg text-brand">{formatRs(item.price)}</p>
        </div>
        <p lang="ur" className="mt-2 font-urdu text-lg leading-loose text-ember">
          {item.name_urdu}
        </p>
        <p className="mt-1 line-clamp-3 text-sm leading-6 text-muted">{item.description}</p>
        <a
          href={whatsappLink(item)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-4 py-3 text-sm font-semibold text-ink"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Order on WhatsApp
        </a>
      </div>
    </article>
  );
}
