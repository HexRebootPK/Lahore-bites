"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchMenu } from "@/lib/api";
import { STARTER_MENU } from "@/lib/menu-data";
import { CATEGORIES, type MenuItem } from "@/lib/types";
import { DishCard } from "./DishCard";

export function MenuBrowser() {
  const [items, setItems] = useState<MenuItem[]>(STARTER_MENU);
  const [source, setSource] = useState<"starter" | "live">("starter");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetchMenu()
      .then((menu) => {
        setItems(menu);
        setSource("live");
      })
      .catch(() => setSource("starter"));
  }, []);

  // Filtering happens in the browser so typing feels instant on a phone.
  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter((item) => {
      const categoryOk = category === "All" || item.category === category;
      const haystack = `${item.name} ${item.name_urdu} ${item.description}`.toLowerCase();
      const searchOk = query === "" || haystack.includes(query);
      return categoryOk && searchOk;
    });
  }, [items, search, category]);

  const chips = ["All", ...CATEGORIES];

  return (
    <div>
      <div className="sticky top-16 z-30 border-b border-white/10 bg-ink/95 px-4 py-3 backdrop-blur-md">
        <label className="sr-only" htmlFor="menu-search">
          Search the menu
        </label>
        <input
          id="menu-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search tikka, biryani, kheer..."
          className="w-full rounded-full border border-white/10 bg-card px-4 py-3 text-base outline-none placeholder:text-muted"
        />
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {chips.map((chip) => {
            const selected = chip === category;
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setCategory(chip)}
                className={
                  selected
                    ? "shrink-0 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-ink"
                    : "shrink-0 rounded-full bg-card px-4 py-2 text-sm font-semibold text-foreground"
                }
              >
                {chip}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6">
        <p className="mb-4 text-xs text-muted">
          {source === "live"
            ? "Loaded from the kitchen database."
            : "Showing the starter menu. Start the API to load PostgreSQL."}{" "}
          {visible.length} dish{visible.length === 1 ? "" : "es"}
        </p>

        {visible.length === 0 ? (
          <p className="rounded-3xl border border-white/10 bg-card px-5 py-10 text-center text-muted">
            No dishes match that search. Try another word or category.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
