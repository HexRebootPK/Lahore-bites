import type { MenuItem } from "./types";

// Photos are from Unsplash. Swap image_url for your own pictures later.
// Keep this list in sync with backend/seed_data.py so the offline menu
// matches the dishes that get inserted into PostgreSQL.

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const STARTER_MENU: MenuItem[] = [
  {
    id: 1,
    name: "Chicken Tikka",
    name_urdu: "چکن تکہ",
    description:
      "Bone-in chicken marinated in yogurt and spices, grilled on charcoal until the edges char.",
    price: 890,
    category: "BBQ",
    image_url: img("photo-1599487488170-d11ec9c172f0"),
    is_veg: false,
    is_spicy: true,
    is_popular: true,
  },
  {
    id: 2,
    name: "Seekh Kebab",
    name_urdu: "سیخ کباب",
    description:
      "Minced beef rolled on skewers with green chilli and coriander, smoked over coal.",
    price: 780,
    category: "BBQ",
    image_url: img("photo-1606491956689-2ea866880c84"),
    is_veg: false,
    is_spicy: true,
    is_popular: false,
  },
  {
    id: 3,
    name: "Malai Boti",
    name_urdu: "ملائی بوٹی",
    description:
      "Creamy boneless chicken, mild and soft, cooked in the tandoor.",
    price: 1050,
    category: "BBQ",
    image_url: img("photo-1610057099443-fde8c4d50f91"),
    is_veg: false,
    is_spicy: false,
    is_popular: true,
  },
  {
    id: 4,
    name: "Beef Bihari Boti",
    name_urdu: "بیف بہاری بوٹی",
    description:
      "Thin beef strips in a papaya and mustard-oil marinade, grilled hard and fast.",
    price: 1290,
    category: "BBQ",
    image_url: img("photo-1544025162-d76694265947"),
    is_veg: false,
    is_spicy: true,
    is_popular: false,
  },
  {
    id: 5,
    name: "Chicken Karahi",
    name_urdu: "چکن کڑاہی",
    description:
      "Half kilogram of chicken with tomato, ginger, and green chilli, finished in a hot karahi.",
    price: 1650,
    category: "Karahi",
    image_url: img("photo-1585937421612-70a008356fbe"),
    is_veg: false,
    is_spicy: true,
    is_popular: true,
  },
  {
    id: 6,
    name: "Mutton Karahi",
    name_urdu: "مٹن کڑاہی",
    description:
      "Slow-cooked mutton with bay leaf and black pepper, served with extra ginger julienne.",
    price: 2850,
    category: "Karahi",
    image_url: img("photo-1565557623262-b51c2513a641"),
    is_veg: false,
    is_spicy: true,
    is_popular: false,
  },
  {
    id: 7,
    name: "White Chicken Karahi",
    name_urdu: "وائٹ کڑاہی",
    description:
      "A milder karahi with yogurt and black pepper, cooked short so the chicken stays soft.",
    price: 1750,
    category: "Karahi",
    image_url: img("photo-1603894584373-5ac82b2ae398"),
    is_veg: false,
    is_spicy: false,
    is_popular: false,
  },
  {
    id: 8,
    name: "Chicken Biryani",
    name_urdu: "چکن بریانی",
    description:
      "Dum-cooked basmati with chicken and potato, stained with Lahori spices.",
    price: 490,
    category: "Biryani",
    image_url: img("photo-1563379091339-03b21ab4a4f8"),
    is_veg: false,
    is_spicy: true,
    is_popular: true,
  },
  {
    id: 9,
    name: "Beef Biryani",
    name_urdu: "بیف بریانی",
    description:
      "Beef on the bone, sealed and steamed so the rice picks up the gravy.",
    price: 590,
    category: "Biryani",
    image_url: img("photo-1631515243349-e0cb75fb8d3a"),
    is_veg: false,
    is_spicy: true,
    is_popular: false,
  },
  {
    id: 10,
    name: "Sindhi Biryani",
    name_urdu: "سندھی بریانی",
    description:
      "A sharper biryani with dried plum, green chilli, and a squeeze of lemon.",
    price: 550,
    category: "Biryani",
    image_url: img("photo-1631452180519-c014fe946bc7"),
    is_veg: false,
    is_spicy: true,
    is_popular: false,
  },
  {
    id: 11,
    name: "Lahori Chargha",
    name_urdu: "لاہوری چرغہ",
    description:
      "A whole chicken, steamed then deep-fried in a charged, spicy batter.",
    price: 1450,
    category: "Fast Food",
    image_url: img("photo-1626645738196-c2a7c87a8f58"),
    is_veg: false,
    is_spicy: true,
    is_popular: true,
  },
  {
    id: 12,
    name: "Crispy Zinger",
    name_urdu: "زنگر برگر",
    description:
      "Buttermilk fried chicken fillet with lettuce and garlic sauce in a toasted bun.",
    price: 690,
    category: "Fast Food",
    image_url: img("photo-1568901346375-23c9450c58cd"),
    is_veg: false,
    is_spicy: true,
    is_popular: false,
  },
  {
    id: 13,
    name: "Loaded Fries",
    name_urdu: "لودڈ فرائز",
    description:
      "Crispy fries covered with grilled chicken, cheese sauce, and mint chutney.",
    price: 450,
    category: "Fast Food",
    image_url: img("photo-1573080496219-bb080dd4f877"),
    is_veg: false,
    is_spicy: false,
    is_popular: false,
  },
  {
    id: 14,
    name: "Gulab Jamun",
    name_urdu: "گلاب جامن",
    description: "Warm milk-solid dumplings soaked in cardamom syrup. Two pieces.",
    price: 320,
    category: "Desserts",
    image_url: img("photo-1589301760014-d929f3979dbc"),
    is_veg: true,
    is_spicy: false,
    is_popular: true,
  },
  {
    id: 15,
    name: "Kheer",
    name_urdu: "کھیر",
    description:
      "Slow-cooked rice pudding with cardamom, almonds, and a pinch of saffron.",
    price: 280,
    category: "Desserts",
    image_url: img("photo-1488477181946-6428a0291777"),
    is_veg: true,
    is_spicy: false,
    is_popular: false,
  },
  {
    id: 16,
    name: "Gajar ka Halwa",
    name_urdu: "گاجر کا حلوہ",
    description:
      "Grated carrot cooked in milk and ghee, finished with pistachios.",
    price: 350,
    category: "Desserts",
    image_url: img("photo-1551024506-0bccd828d307"),
    is_veg: true,
    is_spicy: false,
    is_popular: false,
  },
];

export const HERO_IMAGE = img("photo-1555939594-58d7cb561ad1");
export const ABOUT_IMAGE = img("photo-1517248135467-4c7edcad34c4");
