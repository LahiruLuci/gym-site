"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/app/lib/site";

interface NavbarProps {
  isScrolled: boolean;
  isMenuOpen: boolean;
  setIsMenuOpen: (val: boolean) => void;
}

export default function Navbar({ isScrolled, isMenuOpen, setIsMenuOpen }: NavbarProps) {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Programs", href: "/programs" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-[110] px-6 py-4 md:px-12 flex items-center justify-between transition-all duration-500 ${
          isScrolled
            ? "bg-black/80 backdrop-blur-md border-b border-white/10"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-3" aria-label="Fitness Gym Colombo — home">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-primary font-heading text-xl tracking-widest text-white shadow-[0_0_20px_rgba(255,45,45,0.45)]">
            FG
          </span>
          <span className="hidden font-heading text-2xl uppercase leading-none tracking-widest text-white sm:block">
            Fitness <span className="text-primary">Gym</span>
            <span className="mt-1 block font-accent text-[9px] font-bold uppercase tracking-[0.35em] text-white/60">
              Colombo
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-4 md:gap-10">
          <div className="hidden lg:flex items-center gap-8 font-body text-[13px] font-bold uppercase tracking-widest text-white">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`transition-colors flex items-center gap-1 ${
                  pathname === link.href ? 'text-primary' : 'hover:text-primary'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <Link
            href="/join"
            className="hidden sm:block px-5 py-2.5 bg-primary text-white font-body text-xs md:text-[13px] font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(255,45,45,0.3)] hover:shadow-[0_0_25px_rgba(255,45,45,0.6)]"
          >
            Free Intro
          </Link>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-primary transition-colors z-[110]"
          >
            {isMenuOpen ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl transition-all duration-500 lg:hidden ${
          isMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col h-full p-10 pt-32">
          <div className="flex flex-col gap-8 font-heading text-4xl uppercase tracking-tighter text-white">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)} 
                className={`transition-colors ${
                  pathname === link.href ? 'text-primary' : 'hover:text-primary'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/join"
              onClick={() => setIsMenuOpen(false)}
              className="text-left font-heading hover:text-white transition-colors text-primary mt-4 cursor-pointer uppercase tracking-tighter"
            >
              Free Intro
            </Link>
          </div>
          <div className="mt-auto pt-10 border-t border-white/10">
            {SITE.address ? (
              <>
                <p className="font-body text-muted text-sm uppercase tracking-widest mb-4">Location</p>
                <p className="font-body text-white text-lg">{SITE.address}</p>
              </>
            ) : (
              <>
                <p className="font-body text-muted text-sm uppercase tracking-widest mb-4">Opening Hours</p>
                {SITE.hours.map((h) => (
                  <p key={h.days} className="font-body text-white text-lg">
                    {h.days} · {h.time}
                  </p>
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
