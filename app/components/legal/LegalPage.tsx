import Link from "next/link";
import Footer from "@/app/components/home/Footer";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export default function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white overflow-x-hidden">
      <header className="fixed top-0 w-full z-[110] bg-black/85 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <Link href="/" className="font-heading text-2xl uppercase tracking-widest">
            Fitness <span className="text-primary">Gym</span>
          </Link>
          <nav className="flex items-center gap-5 md:gap-8 font-body text-xs md:text-[13px] font-bold uppercase tracking-widest">
            <Link href="/programs" className="hidden sm:inline hover:text-primary transition-colors">Programs</Link>
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <Link href="/join" className="bg-primary px-4 py-2.5 text-white hover:bg-white hover:text-primary transition-all">
              Free Intro
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-6 pt-36 pb-24 max-w-3xl">
        <p className="font-accent text-primary text-[11px] uppercase tracking-[0.4em] mb-5">Fitness Gym</p>
        <h1 className="font-heading text-5xl md:text-7xl uppercase leading-[0.92] tracking-tighter mb-6">
          {title}
        </h1>
        <p className="font-body text-white/70 text-base md:text-lg leading-relaxed border-l-2 border-primary/60 pl-5 mb-14">
          {intro}
        </p>

        {sections.map((section) => (
          <section key={section.heading} className="mb-10">
            <h2 className="font-heading text-2xl md:text-3xl uppercase tracking-tight mb-4">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph, i) => (
              <p key={i} className="font-body text-white/65 text-base leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <p className="font-body text-sm text-white/40 leading-relaxed border-t border-white/10 pt-8 mt-14">
          Questions about this page? Contact Fitness Gym, 123 Fitness Ave, Colombo 03, Sri Lanka, at{" "}
          <a href="mailto:hello@fitnessgym.lk" className="text-primary font-bold hover:underline">
            hello@fitnessgym.lk
          </a>{" "}
          or{" "}
          <a href="tel:+94771234567" className="text-primary font-bold hover:underline">
            +94 77 123 4567
          </a>
          .
        </p>
      </main>

      <Footer />
    </div>
  );
}
