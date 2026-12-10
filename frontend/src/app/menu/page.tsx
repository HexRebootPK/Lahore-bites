import type { Metadata } from "next";
import { MenuBrowser } from "@/components/MenuBrowser";

export const metadata: Metadata = {
  title: "Menu",
  description: "BBQ, karahi, biryani, fast food, and desserts at Lahore-Bites. Prices in Rs.",
};

export default function MenuPage() {
  return (
    <div>
      <div className="mx-auto max-w-6xl px-4 pt-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">Menu</p>
        <h1 className="mt-2 font-display text-5xl">What is on the fire</h1>
        <p className="mt-2 max-w-md text-muted">
          Search a dish or filter by category. Tap WhatsApp on any plate to order it.
        </p>
      </div>
      <div className="mt-4">
        <MenuBrowser />
      </div>
    </div>
  );
}
