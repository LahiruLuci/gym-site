"use client";

import Link from "next/link";
import { SITE, DIRECTIONS_URL, MAP_EMBED_URL } from "@/app/lib/site";

// Contact rows are built only from non-empty details in app/lib/site.ts.
// While those fields are empty (demo/marketing version) the footer shows
// opening hours and a start-here CTA instead — no holes, no dead links.
const CONTACT_ITEMS = [
  SITE.phoneDisplay && SITE.phoneHref
    ? {
        icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
        text: SITE.phoneDisplay,
        href: SITE.phoneHref,
        external: false,
      }
    : null,
  SITE.email && SITE.emailHref
    ? {
        icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
        text: SITE.email,
        href: SITE.emailHref,
        external: false,
      }
    : null,
  SITE.address && DIRECTIONS_URL
    ? {
        icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z",
        text: SITE.address,
        href: DIRECTIONS_URL,
        external: true,
      }
    : null,
].filter((item) => item !== null);

const HAS_CONTACT = CONTACT_ITEMS.length > 0;
const HAS_MAP = Boolean(SITE.address && MAP_EMBED_URL && DIRECTIONS_URL);

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "Our Trainers", href: "/#trainers" },
  { label: "Pricing", href: "/#pricing" },
  HAS_CONTACT
    ? { label: "Contact", href: "/#contact" }
    : { label: "Free Intro", href: "/join" },
];

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="font-heading text-white uppercase text-lg tracking-[0.15em] mb-6 flex items-center justify-center md:justify-start gap-2">
      <span className="w-2 h-2 bg-primary" />
      {children}
    </h4>
  );
}

function HoursCard({ showLabel = true }: { showLabel?: boolean }) {
  return (
    <div className="bg-white/5 border border-white/10 p-4">
      {showLabel && (
        <p className="text-primary text-[10px] uppercase tracking-[0.2em] mb-2 font-bold">
          Opening Hours
        </p>
      )}
      {SITE.hours.map((h) => (
        <div
          key={h.days}
          className="flex justify-between items-center text-sm font-body mt-1 first:mt-0"
        >
          <span className="text-white">{h.days}</span>
          <span className="text-white/60">{h.time}</span>
        </div>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 bg-zinc-950 border-t border-primary/20 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_30px_rgba(255,45,45,0.8)]" />
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 xl:gap-16 mb-16">
          <div className="flex flex-col text-center md:text-left">
            <div className="font-heading text-4xl text-white uppercase tracking-widest mb-4 inline-block">
              Fitness <span className="text-primary">Gym</span>
            </div>
            <p className="font-body text-white/60 text-sm leading-relaxed mb-8 max-w-xs mx-auto md:mx-0">
              Colombo&apos;s home for strength and fat loss since 2018. Certified coaches, structured programs and a community that shows up.
            </p>
            <Link href="/join" className="inline-flex items-center justify-center md:justify-start gap-2 font-body text-sm font-bold uppercase tracking-[0.2em] text-white hover:text-primary transition-colors">
              Book A Free Intro
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>

          <div className="text-center md:text-left">
            <ColumnHeading>Quick Links</ColumnHeading>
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

          {HAS_CONTACT ? (
            <div className="text-center md:text-left">
              <ColumnHeading>Contact</ColumnHeading>
              <ul className="space-y-5">
                {CONTACT_ITEMS.map((c) => (
                  <li key={c.text} className="flex items-start justify-center md:justify-start gap-3">
                    <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={c.icon} />
                    </svg>
                    <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="font-body text-white/60 text-sm hover:text-primary transition-colors">
                      {c.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="text-center md:text-left">
              <ColumnHeading>Opening Hours</ColumnHeading>
              <HoursCard showLabel={false} />
              <p className="font-body text-white/60 text-sm leading-relaxed mt-5">
                Train before work, after work, or on the weekend — coaching and structured programs every day of the week.
              </p>
            </div>
          )}

          {HAS_MAP ? (
            <div className="text-center md:text-left flex flex-col h-full">
              <ColumnHeading>Location</ColumnHeading>
              <div className="w-full h-32 bg-zinc-900 border border-white/10 relative overflow-hidden mb-3">
                <iframe title={`Map — Fitness Gym, ${SITE.address}`} src={MAP_EMBED_URL} className="absolute inset-0 h-full w-full grayscale contrast-125 opacity-80" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="font-body text-xs font-bold uppercase tracking-[0.2em] text-white/60 hover:text-primary transition-colors mb-6 inline-flex items-center justify-center md:justify-start gap-2">
                Get Directions
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <div className="mt-auto">
                <HoursCard />
              </div>
            </div>
          ) : (
            <div className="text-center md:text-left flex flex-col">
              <ColumnHeading>Start Here</ColumnHeading>
              <p className="font-body text-white/60 text-sm leading-relaxed mb-6">
                Not sure where to begin? Book a free intro session, tell us your goal, and a coach will map out your first steps.
              </p>
              <Link href="/join" className="inline-flex items-center justify-center gap-2 bg-primary px-6 py-3.5 font-body text-xs font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-white hover:text-primary">
                Claim Free Session
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
              <Link href="/programs" className="mt-4 inline-flex items-center justify-center md:justify-start gap-2 font-body text-xs font-bold uppercase tracking-[0.2em] text-white/60 hover:text-primary transition-colors">
                Explore Programs
              </Link>
            </div>
          )}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-white/40 text-xs">
            © {new Date().getFullYear()} Fitness Gym, Colombo, Sri Lanka. All rights reserved.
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
