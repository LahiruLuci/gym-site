import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fitness Blog",
  description: "Training, nutrition and fat-loss guides for Sri Lankan gym members from the Fitness Gym Colombo coaches.",
  openGraph: {
    title: "Fitness Blog | Fitness Gym Colombo",
    description: "Training, nutrition and fat-loss guides for Sri Lankan gym members from the Fitness Gym Colombo coaches.",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
