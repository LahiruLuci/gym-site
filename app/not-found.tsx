import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[200px] rounded-full pointer-events-none" />
      <div className="relative z-10 text-center max-w-2xl">
        <p className="font-accent text-primary text-[11px] uppercase tracking-[0.4em] mb-6">
          Fitness Gym
        </p>
        <h1 className="font-heading text-8xl md:text-9xl uppercase leading-none tracking-tighter">
          404
        </h1>
        <h2 className="font-heading text-3xl md:text-5xl uppercase tracking-tight mt-4 mb-6">
          This Page Missed <span className="text-gradient">Leg Day</span>
        </h2>
        <p className="font-body text-white/60 text-base md:text-lg leading-relaxed mb-10">
          The page you are looking for does not exist or has moved. Head back to
          the gym floor — programs, articles, and your free intro session are
          all still here.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/join"
            className="w-full sm:w-auto bg-primary px-10 py-4 font-body text-xs font-bold uppercase tracking-[0.25em] text-white hover:bg-white hover:text-primary transition-all"
          >
            Book Free Intro
          </Link>
          <Link
            href="/programs"
            className="w-full sm:w-auto border border-white/20 px-10 py-4 font-body text-xs font-bold uppercase tracking-[0.25em] text-white hover:border-primary hover:text-primary transition-all"
          >
            View Programs
          </Link>
          <Link
            href="/"
            className="w-full sm:w-auto border border-white/20 px-10 py-4 font-body text-xs font-bold uppercase tracking-[0.25em] text-white hover:border-primary hover:text-primary transition-all"
          >
            Go Home
          </Link>
        </div>
        <p className="mt-8 font-body text-sm text-white/40">
          Looking for training tips?{" "}
          <Link href="/blog" className="text-primary font-bold hover:underline">
            Read the blog
          </Link>
        </p>
      </div>
    </main>
  );
}
