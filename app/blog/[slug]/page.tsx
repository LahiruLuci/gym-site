import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/app/components/home/Footer";
import CtaBanner from "@/app/components/home/CtaBanner";
import { BLOG_POSTS } from "@/app/lib/data";
import { BLOG_CONTENT } from "@/app/lib/blog-content";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.desc,
    openGraph: {
      type: "article",
      title: `${post.title} | Fitness Gym Colombo`,
      description: post.desc,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const sections = BLOG_CONTENT[slug];
  if (!post || !sections) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white overflow-x-hidden">
      {/* Top bar */}
      <header className="fixed top-0 w-full z-[110] bg-black/85 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <Link href="/" className="font-heading text-2xl uppercase tracking-widest">
            Fitness <span className="text-primary">Gym</span>
          </Link>
          <nav className="flex items-center gap-5 md:gap-8 font-body text-xs md:text-[13px] font-bold uppercase tracking-widest">
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <Link href="/programs" className="hidden sm:inline hover:text-primary transition-colors">Programs</Link>
            <Link href="/join" className="bg-primary px-4 py-2.5 text-white hover:bg-white hover:text-primary transition-all">
              Free Intro
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-16 md:pt-44 md:pb-20 overflow-hidden">
          <div className="absolute inset-0">
            <Image src={post.img} alt={post.title} fill className="object-cover opacity-35" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40" />
          </div>
          <div className="container mx-auto px-6 relative z-10 max-w-4xl">
            <Link href="/blog" className="font-accent text-white/50 text-[10px] uppercase tracking-[0.3em] hover:text-primary transition-colors">
              ← All Articles
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="bg-primary px-3 py-1 font-accent text-[9px] font-bold uppercase tracking-widest">{post.category}</span>
              <span className="font-accent text-white/50 text-[10px] uppercase tracking-widest">{post.date}</span>
              <span className="w-1 h-1 rounded-full bg-primary/60" />
              <span className="font-accent text-white/50 text-[10px] uppercase tracking-widest">{post.readTime}</span>
            </div>
            <h1 className="font-heading text-5xl md:text-7xl uppercase leading-[0.92] tracking-tighter mt-6">
              {post.title}
            </h1>
            <p className="font-body text-white/70 text-base md:text-xl leading-relaxed mt-6 border-l-2 border-primary/60 pl-5 max-w-2xl">
              {post.desc}
            </p>
            <div className="mt-8 flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-white/25">
                <Image src={post.author.img} alt={post.author.name} fill className="object-cover" />
              </div>
              <div>
                <p className="font-body font-bold text-sm uppercase tracking-wider">{post.author.name}</p>
                <p className="font-accent text-white/40 text-[10px] uppercase tracking-widest">{post.author.role}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Article body */}
        <article className="container mx-auto px-6 pb-24 max-w-3xl">
          {sections.map((section) => (
            <section key={section.heading} className="mb-12">
              <h2 className="font-heading text-3xl md:text-4xl uppercase tracking-tight mb-5">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, i) => (
                <p key={i} className="font-body text-white/70 text-base md:text-lg leading-relaxed mb-5">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <div className="border border-primary/30 bg-primary/5 p-8 mt-4">
            <p className="font-accent text-primary text-[10px] uppercase tracking-[0.35em] mb-3">Train With A Coach</p>
            <h2 className="font-heading text-3xl md:text-4xl uppercase tracking-tight mb-4">
              Put This Into Practice
            </h2>
            <p className="font-body text-white/60 leading-relaxed mb-6">
              Reading is step one. Book a free intro session and a Fitness Gym Colombo coach will turn this into a plan built for your goal.
            </p>
            <Link href="/join" className="inline-block bg-primary px-8 py-4 font-body text-xs font-bold uppercase tracking-[0.25em] text-white hover:bg-white hover:text-primary transition-all">
              Book Free Intro
            </Link>
          </div>
        </article>

        {/* Related articles */}
        <section className="border-t border-white/5 py-20">
          <div className="container mx-auto px-6">
            <h2 className="font-heading text-4xl md:text-5xl uppercase tracking-tighter mb-10">
              Keep <span className="text-gradient">Reading</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/blog/${rel.slug}`}
                  className="group bg-zinc-950 border border-white/5 overflow-hidden hover:border-primary/30 transition-all"
                >
                  <div className="relative h-44 overflow-hidden">
                    <Image src={rel.img} alt={rel.title} fill className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                    <span className="absolute top-3 left-3 bg-primary px-2.5 py-1 font-accent text-[9px] font-bold uppercase tracking-widest z-10">
                      {rel.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="font-accent text-white/30 text-[9px] uppercase tracking-widest mb-3">{rel.date} · {rel.readTime}</p>
                    <h3 className="font-heading text-xl uppercase tracking-wide group-hover:text-primary transition-colors">{rel.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <CtaBanner />
      <Footer />
    </div>
  );
}
