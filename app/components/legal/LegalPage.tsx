import Link from "next/link";
import Footer from "@/app/components/home/Footer";
import { SITE } from "@/app/lib/site";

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
          Questions about this page?{" "}
          {SITE.email || SITE.phoneDisplay || SITE.address ? (
            <>
              Contact Fitness Gym
              {SITE.address ? <>, {SITE.address}</> : null}
              {SITE.email && SITE.emailHref ? (
                <>
                  {" "}at{" "}
                  <a href={SITE.emailHref} className="text-primary font-bold hover:underline">
                    {SITE.email}
                  </a>
                </>
              ) : null}
              {SITE.phoneDisplay && SITE.phoneHref ? (
                <>
                  {" "}or{" "}
                  <a href={SITE.phoneHref} className="text-primary font-bold hover:underline">
                    {SITE.phoneDisplay}
                  </a>
                </>
              ) : null}
              .
            </>
          ) : (
            <>
              Please contact the gym through the{" "}
              <Link href="/join" className="text-primary font-bold hover:underline">
                free intro form
              </Link>{" "}
              and our team will get back to you.
            </>
          )}
        </p>
      </main>

      <Footer />
    </div>
  );
}
