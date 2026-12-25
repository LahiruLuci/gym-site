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
 * - Desktop (lg+): cream split layout with the photo card on the right.
 * - Mobile/tablet (<lg): full-bleed rotating background photo with a dark
 *   scrim, copy anchored to the bottom, one in-hero CTA pair, and the
 *   sticky claim bar appearing only after the hero is scrolled past
 *   (so it never overlaps the hero buttons).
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
  /**
   * High-resolution source for the mobile full-bleed background. The desktop
   * card images are only 1024px wide; stretched over a full phone screen
   * (1170x2532 device px, portrait crop) they upscale ~3.7x and look blurry.
   * These in-repo originals are 4200px+, so the portrait crop stays sharp.
   */
  mobileImage: string;
  /** object-position for the mobile full-bleed crop, keeping the subject in frame */
  mobileFocus: string;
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
    mobileImage: "/assets/home-page-hero-slider-1.webp", // 4288x2848 leg press
    mobileFocus: "42% 35%",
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
    mobileImage: "/assets/home-page-hero-slider-3.webp", // 5472x3648 deadlift
    mobileFocus: "53% 40%",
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
    mobileImage: "/assets/home-page-hero-slider-2.webp", // 5194x4000 machine training
    mobileFocus: "42% 35%",
    alt: "Members training together in a group class at Fitness Gym",
    icon: "activity",
  },
];

function LineIcon({ name, className = "h-5 w-5" }: { name: Goal["icon"] | "clock" | "arrow" | "check"; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    flame: <path d="M12 3c1 3-2 4.5-2 7a4 4 0 0 0 8 0c0-1.5-.5-2.5-1-4 2 1.2 3 3.2 3 5.5A8 8 0 0 1 4 12c0-4 3-6 5-9 0 2 .8 3.2 2 4-.3-1.3 0-2.8 1-4Z" />,
    dumbbell: <path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11" />,
    activity: <path d="M3 12h4l2.5-6 4 12L16 12h5" />,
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

  // Sticky mobile claim bar: only after the hero is scrolled past, so it
  // never stacks on top of the hero's own CTA buttons.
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
      className="relative flex min-h-svh flex-col overflow-hidden bg-neutral-950 text-white lg:block lg:min-h-0 lg:bg-[#f5f1ea] lg:text-neutral-950"
    >
      {/* Mobile/tablet: full-bleed rotating background photo (desktop uses
          the split photo card instead). Same crossfade/zoom as the card. */}
      <div className="absolute inset-0 lg:hidden" aria-hidden="true">
        {GOALS.map((g, i) => (
          <div
            key={g.id}
            className="absolute inset-0"
            style={{
              opacity: i === active ? 1 : 0,
              transform: reducedMotion ? "none" : i === active ? "scale(1.03)" : "scale(1)",
              transition: reducedMotion
                ? "opacity 300ms ease"
                : "opacity 900ms ease, transform 4400ms linear",
            }}
          >
            <Image
              src={g.mobileImage}
              alt=""
              fill
              // Portrait crop of a landscape photo shows only ~31% of its
              // width, so request a much wider candidate than 100vw or the
              // browser downloads a small file and upscales the crop.
              sizes="230vw"
              quality={85}
              className="object-cover [filter:contrast(1.06)_saturate(1.08)]"
              style={{ objectPosition: g.mobileFocus }}
              priority={i === 0}
              fetchPriority={i === 0 ? "high" : "low"}
            />
          </div>
        ))}
        {/* Scrim: photo stays clearly visible up top, copy stays readable
            at the bottom where it is anchored */}
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/30 via-45% to-black/90" />
        <div className="absolute inset-0 bg-linear-to-r from-black/45 via-transparent to-transparent" />
      </div>

      {/* Dark scrim behind the fixed navbar so its white links stay readable */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-linear-to-b from-black/75 via-black/35 to-transparent" aria-hidden="true" />
      {/* Soft premium backdrop accents (desktop cream layout only) */}
      <div className="pointer-events-none absolute -right-32 top-24 hidden h-96 w-96 rounded-full bg-primary/15 blur-3xl lg:block" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 bottom-0 hidden h-80 w-80 rounded-full bg-amber-200/40 blur-3xl lg:block" aria-hidden="true" />

      <div
        className="relative z-20 mx-auto grid w-full max-w-7xl flex-1 content-end items-center gap-8 px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-28 sm:px-8 md:pt-32 lg:flex-none lg:content-normal lg:grid-cols-2 lg:gap-14 lg:px-12 lg:pb-24 lg:pt-40"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* ── Left: copy + goal chips ─────────────────────────────── */}
        <div className="min-w-0">
          <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff6b6b] sm:text-xs lg:mb-4 lg:tracking-[0.24em] lg:text-primary">
            <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
            Colombo&apos;s home for strength & fat loss
          </p>

          <div key={goal.id} className="hero-fade-up">
            <h1 className="font-heading text-[42px] uppercase leading-[0.95] tracking-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.55)] sm:text-6xl lg:text-7xl lg:text-neutral-950 lg:drop-shadow-none xl:text-[84px]">
              {goal.headlineTop}
              <span className="block text-primary">{goal.headlineAccent}</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base lg:mt-5 lg:text-lg lg:text-neutral-700">
              {goal.sub}
            </p>
          </div>

          {/* Goal chips — one row, touch-friendly */}
          <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3 lg:mt-7 lg:flex lg:flex-wrap" role="group" aria-label="Choose your fitness goal">
            {GOALS.map((g, i) => (
              <button
                key={g.id}
                type="button"
                onClick={() => select(i)}
                aria-pressed={i === active}
                className={`flex min-h-[52px] min-w-0 flex-col items-center justify-center gap-1 rounded-2xl border px-1 py-2 text-center text-[10px] font-bold uppercase leading-[1.15] tracking-wide transition-all duration-300 sm:text-xs lg:min-h-11 lg:leading-normal lg:flex-row lg:gap-2 lg:rounded-full lg:px-5 lg:py-2.5 ${
                  i === active
                    ? "border-primary bg-primary text-white shadow-lg shadow-primary/40 lg:border-neutral-950 lg:bg-neutral-950 lg:shadow-neutral-950/20"
                    : "border-white/35 bg-black/40 text-white backdrop-blur-md hover:border-white lg:border-neutral-300 lg:bg-white/70 lg:text-neutral-700 lg:backdrop-blur-none lg:hover:border-neutral-950 lg:hover:text-neutral-950"
                }`}
              >
                <LineIcon name={g.icon} className="h-4 w-4 shrink-0" />
                <span className="leading-tight">{g.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center lg:mt-8 lg:gap-3">
            <Link
              href="/join"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-white shadow-[0_12px_32px_rgba(255,45,45,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-950"
            >
              Book Free Intro
              <LineIcon name="arrow" className="h-4 w-4" />
            </Link>
            <Link
              href="/programs"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-white backdrop-blur-md transition-all duration-300 hover:border-white lg:border-neutral-300 lg:bg-white/60 lg:text-neutral-800 lg:backdrop-blur-none lg:hover:border-neutral-950"
            >
              See Programs
            </Link>
          </div>

          {/* Mobile/tablet: program label + slide progress (the desktop
              photo card carries these on lg+) */}
          <div className="mt-5 lg:hidden">
            <div className="flex items-center justify-between gap-3" key={`mobile-overlay-${goal.id}`}>
              <p className="hero-fade-up min-w-0 text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
                Your program
                <span className="ml-2 text-xs tracking-widest text-white">{goal.program}</span>
              </p>
              <p className="shrink-0 font-accent text-[11px] font-bold tracking-[0.2em] text-white/80" aria-hidden="true">
                {String(active + 1).padStart(2, "0")} / {String(GOALS.length).padStart(2, "0")}
              </p>
            </div>
            <div className="mt-1 flex gap-2" role="group" aria-label="Hero slides">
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

          <ul className="mt-7 hidden flex-wrap gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-wide text-neutral-600 lg:flex">
            {["Free intro session", "Expert coaches", "All levels welcome"].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <LineIcon name="check" className="h-3.5 w-3.5 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Right: auto-changing photo card (desktop split only; below
            lg the full-bleed background photo above replaces it) ──── */}
        <div
          className="relative hidden min-w-0 touch-pan-y lg:block"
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
                  quality={85}
                  className="object-cover"
                  priority={i === 0}
                />
              </div>
            ))}

            {/* Bottom gradient for overlay legibility */}
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-black/20" aria-hidden="true" />

            {/* Location / free-intro badge (no invented rating) */}
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/90 py-1.5 pl-3 pr-4 text-neutral-950 shadow-lg backdrop-blur">
              <LineIcon name="check" className="h-4 w-4 text-primary" />
              <span className="text-sm font-extrabold">Free intro</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Colombo 03</span>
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

      {/* ── Sticky mobile claim bar: appears only once the hero (with its
          own CTA) is scrolled past, so buttons never overlap ──────── */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-all duration-500 lg:hidden ${
          heroVisible ? "pointer-events-none translate-y-24 opacity-0" : "translate-y-0 opacity-100"
        }`}
        aria-hidden={heroVisible}
      >
        <Link
          href="/join"
          tabIndex={heroVisible ? -1 : undefined}
          className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-primary text-sm font-bold uppercase tracking-widest text-white shadow-[0_16px_40px_rgba(255,45,45,0.45)] ring-1 ring-white/20"
        >
          Claim Free Session
          <LineIcon name="arrow" className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
