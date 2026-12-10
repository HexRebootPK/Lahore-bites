// Restaurant details used across the site.
// Change the phone number here and every WhatsApp / call button updates.

export const SITE = {
  name: "Lahore-Bites",
  phoneDisplay: "0300 555 0142",
  phoneTel: "+923005550142",
  whatsapp: "923005550142",
  address: "Shop 14, MM Alam Road, Gulberg III, Lahore",
  hours: "Every day, 12:00 PM to 1:00 AM",
  mapSrc:
    "https://maps.google.com/maps?q=MM%20Alam%20Road%20Gulberg%20III%20Lahore&z=16&output=embed",
};

export function formatRs(price: number) {
  return `Rs ${price.toLocaleString("en-PK")}`;
}

// Opens WhatsApp with a ready-made message. Pass a dish to order that plate.
export function whatsappLink(item?: { name: string; price: number }) {
  const text = item
    ? `Assalam o Alaikum, I want to order ${item.name} (${formatRs(item.price)}) from Lahore-Bites.`
    : "Assalam o Alaikum, I want to place an order from Lahore-Bites.";
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}
