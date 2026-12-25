import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Fitness Gym Colombo since 2018 — 1,200+ members coached and 500+ transformations in Colombo 03, Sri Lanka.",
  openGraph: {
    title: "About Us | Fitness Gym Colombo",
    description: "Fitness Gym Colombo since 2018 — 1,200+ members coached and 500+ transformations in Colombo 03, Sri Lanka.",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
