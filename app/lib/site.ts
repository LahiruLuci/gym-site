// Single source of truth for the gym's identity.
// A buyer rebranding this template should only need to edit this file
// (plus their real photos, prices and legal details).
export const SITE = {
  name: "Fitness Gym",
  city: "Colombo",
  country: "Sri Lanka",
  address: "123 Fitness Ave, Colombo 03, Sri Lanka",
  phoneDisplay: "+94 77 123 4567",
  phoneHref: "tel:+94771234567",
  whatsappNumber: "94771234567",
  email: "hello@fitnessgym.lk",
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

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
  "Hi Fitness Gym, I'd like to book a free intro session",
)}`;
