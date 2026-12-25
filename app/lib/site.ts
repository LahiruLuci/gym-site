// Single source of truth for the gym's identity.
// A buyer rebranding this template should only need to edit this file
// (plus their real photos, prices and legal details).
export const SITE = {
  name: "Fitness Gym",
  city: "Colombo",
  country: "Sri Lanka",
  // Fill in buyer's real details here — UI hides empty contact info automatically.
  // Leave a field as "" and every button/row that would use it disappears
  // (footer contact rows, map + directions, floating WhatsApp button).
  // phoneHref / emailHref are the tappable link versions of phone / email.
  address: "",
  phoneDisplay: "",
  phoneHref: "",
  whatsappNumber: "",
  email: "",
  emailHref: "",
  url: "https://gym-site-three-omega.vercel.app",
  hours: [
    { days: "Mon – Sat", time: "5 AM – 10 PM" },
    { days: "Sunday", time: "6 AM – 8 PM" },
  ],
  // One consistent template stat set used across every page.
  stats: {
    since: "2018",
    years: "8",
    membersCoached: "1,200+",
    transformations: "500+",
    coaches: "3",
  },
} as const;

// Derived contact links — empty strings while the details above are empty,
// so components can simply check truthiness before rendering.
export const WHATSAPP_URL = SITE.whatsappNumber
  ? `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
      "Hi Fitness Gym, I'd like to book a free intro session",
    )}`
  : "";

export const DIRECTIONS_URL = SITE.address
  ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.address)}`
  : "";

export const MAP_EMBED_URL = SITE.address
  ? `https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`
  : "";
