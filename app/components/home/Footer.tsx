"use client";

import Link from "next/link";

const ADDRESS = "123 Fitness Ave, Colombo 03, Sri Lanka";
const MAPS_QUERY = encodeURIComponent(ADDRESS);
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`;

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "Our Trainers", href: "/#trainers" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Contact", href: "/#contact" },
];

const CONTACT_ITEMS = [
  {
    icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
    text: "+94 77 123 4567",
    href: "tel:+94771234567",
  },
  {
    icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    text: "hello@fitnessgym.lk",
    href: "mailto:hello@fitnessgym.lk",
  },
  {
    icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z",
    text: ADDRESS,
    href: DIRECTIONS_URL,
    external: true,
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 bg-zinc-950 border-t border-primary/20 relative overflow-hidden">
      {/* Decorative top red glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_30px_rgba(255,45,45,0.8)]" />

      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 xl:gap-16 mb-16">

          {/* 1. Brand Info & CTA */}
          <div className="flex flex-col text-center md:text-left">
            <div className="font-heading text-4xl text-white uppercase tracking-widest mb-4 inline-block">
              Fitness <span className="text-primary">Gym</span>
            </div>
            <p className="font-body text-white/60 text-sm leading-relaxed mb-8 max-w-xs mx-auto md:mx-0">
              Colombo&apos;s home for strength and fat loss since 2018. Certified coaches, structured programs and a community that shows up.
            </p>
            <Link
              href="/join"
              className="inline-flex items-center justify-center md:justify-start gap-2 font-body text-sm font-bold uppercase tracking-[0.2em] text-white hover:text-primary transition-colors"
            >
              Book A Free Intro
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>

          {/* 2. Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="font-heading text-white uppercase text-lg tracking-[0.15em] mb-6 flex items-center justify-center md:justify-start gap-2">
              <span className="w-2 h-2 bg-primary" />
              Quick Links
            </h4>
            <ul className="space-y-4">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="font-body text-white/60 text-sm hover:text-primary transition-colors duration-300 flex items-center justify-center md:justify-start gap-2 group">
                    <span className="w-0 h-px bg-primary group-hover:w-4 transition-all duration-300 inline-block" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Contact Info */}
          <div className="text-center md:text-left">
            <h4 className="font-heading text-white uppercase text-lg tracking-[0.15em] mb-6 flex items-center justify-center md:justify-start gap-2">
              <span className="w-2 h-2 bg-primary" />
              Contact
            </h4>
            <ul className="space-y-5">
              {CONTACT_ITEMS.map((c) => (
                <li key={c.text} className="flex items-start justify-center md:justify-start gap-3">
                  <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={c.icon} />
                  </svg>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="font-body text-white/60 text-sm hover:text-primary transition-colors"
                  >
                    {c.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Map & Opening Hours */}
          <div className="text-center md:text-left flex flex-col h-full">
            <h4 className="font-heading text-white uppercase text-lg tracking-[0.15em] mb-6 flex items-center justify-center md:justify-start gap-2">
              <span className="w-2 h-2 bg-primary" />
              Location
            </h4>

            <div className="w-full h-32 bg-zinc-900 border border-white/10 relative overflow-hidden mb-3">
              <iframe
                title={`Map — Fitness Gym, ${ADDRESS}`}
                src={`https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`}
                className="absolute inset-0 h-full w-full grayscale contrast-125 opacity-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs font-bold uppercase tracking-[0.2em] text-white/60 hover:text-primary transition-colors mb-6 inline-flex items-center justify-center md:justify-start gap-2"
            >
              Get Directions
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            <div className="mt-auto bg-white/5 border border-white/10 p-4">
              <p className="text-primary text-[10px] uppercase tracking-[0.2em] mb-1 font-bold">Opening Hours</p>
              <div className="flex justify-between items-center text-sm font-body">
                <span className="text-white">Mon – Sat</span>
                <span className="text-white/60">5 AM – 10 PM</span>
              </div>
              <div className="flex justify-between items-center text-sm font-body mt-1">
                <span className="text-white">Sunday</span>
                <span className="text-white/60">6 AM – 8 PM</span>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-white/40 text-xs">
            © {new Date().getFullYear()} Fitness Gym, Colombo 03, Sri Lanka. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="font-body text-white/40 text-xs hover:text-primary transition-colors duration-300 uppercase tracking-wider">Privacy Policy</Link>
            <Link href="/terms" className="font-body text-white/40 text-xs hover:text-primary transition-colors duration-300 uppercase tracking-wider">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
