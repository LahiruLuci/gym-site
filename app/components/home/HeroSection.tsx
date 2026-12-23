"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * Premium Split hero (approved Concept 02 from the Gym Hero Concepts Space).
 * - Goal chips auto-cycle every ~4.4s, synced with image, headline, copy,
 *   program overlay, progress segments and the 01/03 counter.
 * - Tapping a chip/segment or swiping the photo pauses auto-play briefly.
 * - No emojis: clean inline line icons only.
 * - Mobile-first, with a sticky claim bar that hides past the hero.
 */

const AUTOPLAY_MS = 4400;
const PAUSE_MS = 9000;

type Goal = {
  id: string;
  label: string;
  headlineTop: string;
  headlineAccent: string;
  sub: string;
  program: string;
  image: string;
  alt: string;
  icon: "flame" | "dumbbell" | "activity";
};

const GOALS: Goal[] = [
  {
    id: "fat",
    label: "Lose Fat",
    headlineTop: "Lose fat.",
    headlineAccent: "Keep muscle.",
    sub: "Burn fat with high-intensity plans, nutrition guidance and expert coaches who check your progress — starting with a free intro session.",
    program: "Fat Loss Program",
    image: "/assets/train-hard.webp",
    alt: "Member training hard during a fat loss workout at Fitness Gym",
    icon: "flame",
  },
  {
    id: "muscle",
    label: "Build Muscle",
    headlineTop: "Build real muscle.",
    headlineAccent: "Earn every rep.",
    sub: "Structured workouts and progressive overload with expert guidance, so every session moves your size and strength forward.",
    program: "Strength Training",
    image: "/assets/muscles-builder.webp",
    alt: "Athlete building muscle with strength training at Fitness Gym",
    icon: "dumbbell",
  },
  {
    id: "fit",
    label: "Get Fit",
    headlineTop: "Get fit. Stay strong.",
    headlineAccent: "Train together.",
    sub: "High-motivation group training and daily workouts for every level — train hard, have fun, make friends.",
    program: "Group Training",
    image: "/assets/group-energy.webp",
    alt: "Members training together in a group class at Fitness Gym",
    icon: "activity",
  },
];

function LineIcon({ name, className = "h-5 w-5" }: { name: Goal["icon"] | "star" | "clock" | "arrow" | "check"; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    flame: <path d="M12 3c1 3-2 4.5-2 7a4 4 0 0 0 8 0c0-1.5-.5-2.5-1-4 2 1.2 3 3.2 3 5.5A8 8 0 0 1 4 12c0-4 3-6 5-9 0 2 .8 3.2 2 4-.3-1.3 0-2.8 1-4Z" />,
    dumbbell: <path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11" />,
    activity: <path d="M3 12h4l2.5-6 4 12L16 12h5" />,
    star: <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z" />,
    clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  };
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [pauseTick, setPauseTick] = useState(0);
  const [heroVisible, setHeroVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const goal = GOALS[active];

  // Respect prefers-reduced-motion: no auto-play, no zoom.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Auto-cycle goals, unless paused by interaction or reduced motion.
  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = setInterval(() => {
      setActive((p) => (p + 1) % GOALS.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, reducedMotion]);

  // Resume auto-play a few seconds after manual interaction.
  useEffect(() => {
    if (!paused) return;
    const timer = setTimeout(() => setPaused(false), PAUSE_MS);
    return () => clearTimeout(timer);
  }, [paused, pauseTick]);

  // Sticky mobile claim bar: only while the hero is on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const select = (index: number) => {
    setActive(index);
    setPaused(true);
    setPauseTick((t) => t + 1);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < 42) return;
    select((active + (dx < 0 ? 1 : GOALS.length - 1)) % GOALS.length);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Fitness Gym — choose your goal"
      className="relative overflow-hidden bg-[#f5f1ea] text-neutral-950"
    >
      {/* Dark scrim behind the fixed navbar so its white links stay readable */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-linear-to-b from-black/75 via-black/35 to-transparent" aria-hidden="true" />
      {/* Soft premium backdrop accents */}
      <div className="pointer-events-none absolute -right-32 top-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-amber-200/40 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-5 pb-16 pt-32 sm:px-8 md:pt-36 lg:grid-cols-2 lg:gap-14 lg:px-12 lg:pb-24 lg:pt-40">
        {/* ── Left: copy + goal chips ─────────────────────────────── */}
        <div className="min-w-0">
          <p className="mb-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-primary sm:text-xs">
            <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
            The Best Gym in Tustin, CA
          </p>

          <div key={goal.id} className="hero-fade-up">
            <h1 className="font-heading text-[44px] uppercase leading-[0.95] tracking-tight text-neutral-950 sm:text-6xl lg:text-7xl xl:text-[84px]">
              {goal.headlineTop}
              <span className="block text-primary">{goal.headlineAccent}</span>
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-neutral-700 sm:text-base lg:text-lg">
              {goal.sub}
            </p>
          </div>

          {/* Goal chips — one row, touch-friendly */}
          <div className="mt-7 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3" role="group" aria-label="Choose your fitness goal">
            {GOALS.map((g, i) => (
              <button
                key={g.id}
                type="button"
                onClick={() => select(i)}
                aria-pressed={i === active}
                className={`flex min-h-11 flex-col items-center justify-center gap-1 rounded-2xl border px-2 py-2.5 text-[11px] font-bold uppercase tracking-wide transition-all duration-300 sm:flex-row sm:gap-2 sm:rounded-full sm:px-5 sm:text-xs ${
                  i === active
                    ? "border-neutral-950 bg-neutral-950 text-white shadow-lg shadow-neutral-950/20"
                    : "border-neutral-300 bg-white/70 text-neutral-700 hover:border-neutral-950 hover:text-neutral-950"
                }`}
              >
                <LineIcon name={g.icon} className="h-4 w-4 shrink-0" />
                <span className="leading-tight">{g.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/join"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-white shadow-[0_12px_32px_rgba(255,45,45,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-950"
            >
              Book Free Intro
              <LineIcon name="arrow" className="h-4 w-4" />
            </Link>
            <Link
              href="/programs"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-neutral-300 bg-white/60 px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-neutral-800 transition-all duration-300 hover:border-neutral-950"
            >
              See Programs
            </Link>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-wide text-neutral-600">
            {["Free intro session", "Expert coaches", "All levels welcome"].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <LineIcon name="check" className="h-3.5 w-3.5 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Right: auto-changing photo card ─────────────────────── */}
        <div
          className="relative min-w-0 touch-pan-y"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-2xl shadow-neutral-950/25 ring-1 ring-black/10 min-[480px]:aspect-[16/11] lg:aspect-auto lg:h-[600px]">
            {GOALS.map((g, i) => (
              <div
                key={g.id}
                aria-hidden={i !== active}
                className="absolute inset-0"
                style={{
                  opacity: i === active ? 1 : 0,
                  transform: reducedMotion ? "none" : i === active ? "scale(1.08)" : "scale(1)",
                  transition: reducedMotion
                    ? "opacity 300ms ease"
                    : "opacity 900ms ease, transform 4400ms linear",
                }}
              >
                <Image
                  src={g.image}
                  alt={i === active ? g.alt : ""}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority={i === 0}
                />
              </div>
            ))}

            {/* Bottom gradient for overlay legibility */}
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-black/20" aria-hidden="true" />

            {/* Rating overlay */}
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/90 py-1.5 pl-3 pr-4 text-neutral-950 shadow-lg backdrop-blur">
              <LineIcon name="star" className="h-4 w-4 text-primary" />
              <span className="text-sm font-extrabold">4.9</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Avg rating</span>
            </div>

            {/* Counter */}
            <div className="absolute right-4 top-4 rounded-full bg-black/45 px-3 py-1.5 font-accent text-xs font-bold tracking-[0.2em] text-white backdrop-blur" aria-hidden="true">
              {String(active + 1).padStart(2, "0")} / {String(GOALS.length).padStart(2, "0")}
            </div>

            {/* Program + next class overlay */}
            <div className="absolute inset-x-4 bottom-12 sm:inset-x-5" key={`overlay-${goal.id}`}>
              <div className="hero-fade-up flex flex-wrap items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/70">Your program</p>
                  <p className="font-heading text-3xl uppercase leading-none text-white sm:text-4xl">{goal.program}</p>
                </div>
                <div className="flex items-center gap-2 rounded-2xl bg-white/12 px-3.5 py-2.5 text-white ring-1 ring-white/25 backdrop-blur">
                  <LineIcon name="clock" className="h-4 w-4 shrink-0" />
                  <span className="text-[11px] font-bold uppercase leading-tight tracking-wide">
                    Next class
                    <span className="block text-white/70">Free intro included</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Progress segments */}
            <div className="absolute inset-x-4 bottom-4 flex gap-2 sm:inset-x-5" role="group" aria-label="Hero slides">
              {GOALS.map((g, i) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => select(i)}
                  aria-label={`Show ${g.label}`}
                  aria-current={i === active}
                  className="flex h-6 flex-1 items-center"
                >
                  <span className="relative h-1 w-full overflow-hidden rounded-full bg-white/30">
                    {i === active && (
                      <span
                        key={`${active}-${pauseTick}`}
                        className="absolute inset-y-0 left-0 rounded-full bg-primary"
                        style={
                          reducedMotion
                            ? { width: "100%" }
                            : { animation: `hero-progress ${AUTOPLAY_MS}ms linear forwards` }
                        }
                      />
                    )}
                    {i < active && <span className="absolute inset-0 rounded-full bg-white/80" />}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Sticky mobile claim bar (hero only) ───────────────────── */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-all duration-500 lg:hidden ${
          heroVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
        }`}
      >
        <Link
          href="/join"
          className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-primary text-sm font-bold uppercase tracking-widest text-white shadow-[0_16px_40px_rgba(255,45,45,0.45)] ring-1 ring-white/20"
        >
          Claim Free Session
          <LineIcon name="arrow" className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
