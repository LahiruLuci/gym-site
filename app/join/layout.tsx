import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book A Free Intro",
  description: "Book a free intro session at Fitness Gym, 123 Fitness Ave, Colombo 03, Sri Lanka. Mon – Sat 5 AM – 10 PM, Sun 6 AM – 8 PM.",
  openGraph: {
    title: "Book A Free Intro | Fitness Gym Colombo",
    description: "Book a free intro session at Fitness Gym, 123 Fitness Ave, Colombo 03, Sri Lanka. Mon – Sat 5 AM – 10 PM, Sun 6 AM – 8 PM.",
  },
};

export default function JoinLayout({ children }: { children: React.ReactNode }) {
  return children;
}
