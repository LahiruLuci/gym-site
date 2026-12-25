import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Training Programs",
  description: "Fat loss, strength, personal training and group programs at Fitness Gym, Colombo 03, Sri Lanka.",
  openGraph: {
    title: "Training Programs | Fitness Gym Colombo",
    description: "Fat loss, strength, personal training and group programs at Fitness Gym, Colombo 03, Sri Lanka.",
  },
};

export default function ProgramsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
