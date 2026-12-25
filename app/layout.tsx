import type { Metadata } from "next";
import { Bebas_Neue, Inter, Oswald } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas-neue",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gym-site-three-omega.vercel.app"),
  title: {
    default: "Fitness Gym Colombo | Strength, Fat Loss & Coaching in Sri Lanka",
    template: "%s | Fitness Gym Colombo",
  },
  description:
    "Fitness Gym in Colombo 03, Sri Lanka — strength, fat loss and personal coaching since 2018. 1,200+ members coached, 500+ transformations, 3 certified coaches. Book a free intro session.",
  keywords: ["gym Colombo", "fitness Sri Lanka", "personal trainer Colombo", "fat loss Colombo", "strength training Sri Lanka"],
  openGraph: {
    type: "website",
    locale: "en_LK",
    siteName: "Fitness Gym Colombo",
    title: "Fitness Gym Colombo | Strength, Fat Loss & Coaching in Sri Lanka",
    description:
      "Colombo 03 gym for strength and fat loss since 2018. Book a free intro session or message us on WhatsApp.",
    url: "https://gym-site-three-omega.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fitness Gym Colombo",
    description: "Strength, fat loss and personal coaching in Colombo 03, Sri Lanka. Book a free intro session.",
  },
  robots: { index: true, follow: true },
};

import { Suspense } from "react";
import PageLoader from "./components/ui/PageLoader";
import WhatsAppButton from "./components/ui/WhatsAppButton";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${inter.variable} ${oswald.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-body">
        <Suspense fallback={null}>
          <PageLoader />
        </Suspense>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
