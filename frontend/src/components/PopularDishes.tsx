"use client";

import { useEffect, useState } from "react";
import { fetchMenu } from "@/lib/api";
import { STARTER_MENU } from "@/lib/menu-data";
import type { MenuItem } from "@/lib/types";
import { DishCard } from "./DishCard";

function popularFrom(menu: MenuItem[]) {
  const popular = menu.filter((item) => item.is_popular);
  return popular.length ? popular : menu.slice(0, 4);
}

export function PopularDishes() {
  // Start with the built-in menu so the page is never blank.
  // If the API is running, replace it with the database menu.
  const [items, setItems] = useState<MenuItem[]>(popularFrom(STARTER_MENU));

  useEffect(() => {
    fetchMenu()
      .then((menu) => setItems(popularFrom(menu)))
      .catch(() => {
        // Keep the starter menu when the backend is off.
      });
  }, []);

  return (
    <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3">
      {items.map((item) => (
        <div key={item.id} className="w-[82%] shrink-0 snap-start sm:w-[48%] md:w-auto">
          <DishCard item={item} />
        </div>
      ))}
    </div>
  );
}
