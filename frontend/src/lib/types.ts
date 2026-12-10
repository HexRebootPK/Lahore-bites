// Shared shapes for dishes and table bookings.
// Field names match the JSON from the FastAPI backend (snake_case).

export const CATEGORIES = [
  "BBQ",
  "Karahi",
  "Biryani",
  "Fast Food",
  "Desserts",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type MenuItem = {
  id: number;
  name: string;
  name_urdu: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  is_veg: boolean;
  is_spicy: boolean;
  is_popular: boolean;
};

export type Reservation = {
  id: number;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  created_at: string;
};

// Fields the admin form sends when creating or editing a dish.
export type MenuItemInput = {
  name: string;
  name_urdu: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  is_veg: boolean;
  is_spicy: boolean;
  is_popular: boolean;
};
