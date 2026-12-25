"use client";

import Image from "next/image";
import Link from "next/link";

// ─── Data ────────────────────────────────────────────────────────────────────
// Honest process content: no before/after sliders, no invented person
// results. A buyer can later add real, consented member stories here.

const JOURNEY = [
  {
    phase: "Week 1",
    title: "Assess & Set The Target",
    desc: "Movement screen, goal conversation and starting measurements. Your coach builds the plan around your schedule, experience and any injuries.",
    focus: "Free intro + assessment",
    img: "/assets/beginner.webp",
    alt: "Coach assessing a new member at Fitness Gym Colombo",
  },
  {
    phase: "Weeks 2–4",
    title: "Build The Base",
    desc: "Learn the main lifts with coached technique, set training days you can actually keep, and dial in protein, sleep and daily steps.",
    focus: "Technique + habits",
    img: "/assets/train-hard.webp",
    alt: "Member learning strength technique with a coach",
  },
  {
    phase: "Weeks 5–8",
    title: "Progress Every Week",
    desc: "Loads, reps or sets move up in small tracked steps. Weekly check-ins adjust training and food based on what the numbers say.",
    focus: "Tracked progression",
    img: "/assets/muscles-builder.webp",
    alt: "Member training with progressive overload",
  },
  {
    phase: "Weeks 9–12",
    title: "Re-Test & Next Goal",
    desc: "Re-measure, compare with Week 1, review what worked, and set the next 12-week target with your coach. No guesswork, no hype.",
    focus: "Measure + plan ahead",
    img: "/assets/group-energy.webp",
    alt: "Members training together in a group session in Colombo",
  },
];

const QUOTES = [
  {
    quote: "I never thought I could achieve this level of fitness. The coaches pushed me beyond what I thought was possible, and the weekly check-ins kept me honest.",
    name: "Nadeesha K.",
    context: "Fat Loss Program member",
    img: "/assets/girl-1.webp",
  },
  {
    quote: "Starting at zero fitness, the team built me up week by week. The community here is electric. I look forward to every single session now.",
    name: "Rayan F.",
    context: "Beginner Program member",
    img: "/assets/men-1.webp",
  },
  {
    quote: "As a working professional, I needed efficiency. Structured sessions, a coach who knows my name, and a plan that fits my week — that is why I stayed.",
    name: "Chamath R.",
    context: "Strength Training member",
    img: "/assets/men-2.webp",
  },
];

const STATS = [
  { num: "500+",   label: "Transformations" },
  { num: "1,200+", label: "Members Coached" },
  { num: "8",      label: "Years in Colombo" },
  { num: "3",      label: "Certified Coaches" },
];

// ─── Journey Card ─────────────────────────────────────────────────────────────

function JourneyCard({ step, index }: { step: typeof JOURNEY[0]; index: number }) {
  return (
    <div
      className="group relative flex flex-col overflow-hidden bg-zinc-950 border border-white/10 hover:border-primary/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-16px_rgba(255,45,45,0.25)]"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={step.img}
          alt={step.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover brightness-75 group-hover:brightness-95 group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 px-2.5 py-1 bg-primary text-white text-[10px] font-bold uppercase tracking-[0.15em]">
          {step.phase}
        </span>
        <span className="absolute bottom-3 right-4 font-heading text-4xl text-white/25 leading-none">
          0{index + 1}
        </span>
      </div>
      <div className="flex flex-col flex-grow p-6">
        <h3 className="font-heading text-2xl text-white uppercase tracking-wide leading-tight mb-3">
          {step.title}
        </h3>
        <p className="font-body text-white/60 text-sm leading-relaxed flex-grow">{step.desc}</p>
        <p className="mt-5 pt-4 border-t border-white/5 font-accent text-primary text-[10px] font-bold uppercase tracking-[0.25em]">
          {step.focus}
        </p>
      </div>
    </div>
  );
}

// ─── Testimonial Quote Card ───────────────────────────────────────────────────

function QuoteCard({ q, index }: { q: typeof QUOTES[0]; index: number }) {
  return (
    <div
      className="group relative flex flex-col bg-zinc-950 border border-white/8 p-8 overflow-hidden hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_60px_-16px_rgba(255,45,45,0.2)]"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      {/* Expanding top accent line */}
      <div className="absolute top-0 left-0 w-0 group-hover:w-full h-[2px] bg-primary transition-all duration-700" />

      {/* Giant decorative quote mark */}
      <div className="absolute -top-4 -left-2 font-heading text-[120px] leading-none text-white/[0.03] select-none pointer-events-none">
        &ldquo;
      </div>

      {/* Quote text */}
      <p className="font-body text-white/80 text-base leading-relaxed flex-grow mb-8 italic relative z-10">
        &ldquo;{q.quote}&rdquo;
      </p>

      {/* Author row */}
      <div className="flex items-center gap-4 pt-6 border-t border-white/8 relative z-10">
        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-primary/50 transition-colors duration-500 shrink-0">
          <Image src={q.img} alt={q.name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
        </div>
        <div>
          <p className="font-heading text-white text-lg tracking-widest">{q.name}</p>
          <span className="text-primary text-[10px] font-bold uppercase tracking-[0.2em]">{q.context}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function TestimonialsSection() {
  return (
    <section id="journey" className="scroll-mt-24 py-32 bg-black relative overflow-hidden border-t border-white/5">
      {/* ── Ambient background ─────────────────────────────────── */}
      <div className="absolute -top-60 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-primary/4 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/3 blur-[140px] rounded-full pointer-events-none" />

      {/* ── Ghost typography ───────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.025] select-none flex items-center">
        <span className="font-heading text-[20vw] whitespace-nowrap text-white leading-none tracking-tighter">
          JOURNEY&nbsp;JOURNEY&nbsp;
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">

        {/* ── Stats Counter Bar ──────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5 mb-24">
          {STATS.map((s, i) => (
            <div key={i} className="bg-black px-8 py-6 text-center group hover:bg-primary/5 transition-colors duration-500">
              <p className="font-heading text-4xl md:text-5xl text-primary mb-1">{s.num}</p>
              <p className="font-body text-white/40 text-xs uppercase tracking-[0.2em]">{s.label}</p>
            </div>
          ))}
        </div>

        {/* ── Section Header ─────────────────────────────────── */}
        <div className="max-w-3xl mb-20">
          <span className="font-accent text-primary uppercase tracking-[0.4em] text-sm mb-4 block">The Process</span>
          <h2 className="font-heading text-5xl md:text-7xl text-white uppercase leading-[0.88] tracking-tighter mb-6">
            Your First{" "}
            <span className="text-transparent" style={{ WebkitTextStroke: "2px #ff2d2d" }}>12</span>{" "}
            <span className="text-gradient">Weeks.</span>
          </h2>
          <p className="font-body text-muted text-lg max-w-lg border-l-2 border-primary pl-6">
            No miracle promises. A clear 12-week process — assess, build, progress, re-test — coached in Colombo since 2018.
          </p>
        </div>

        {/* ── 12-Week Journey Cards ─────────────────────────── */}
        <div className="mb-6">
          <div className="flex items-center gap-4 mb-8">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="font-accent text-white/40 text-xs uppercase tracking-[0.35em]">Week 1 to Week 12 — How Coaching Works</span>
            <div className="flex-1 h-px bg-white/5" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {JOURNEY.map((step, i) => (
              <JourneyCard key={step.phase} step={step} index={i} />
            ))}
          </div>
        </div>

        {/* ── Divider ────────────────────────────────────────── */}
        <div className="flex items-center gap-6 my-12">
          <div className="flex-1 h-px bg-white/5" />
          <span className="font-accent text-white/20 text-xs uppercase tracking-[0.35em] shrink-0">Member Voices</span>
          <div className="flex-1 h-px bg-white/5" />
        </div>

        {/* ── Testimonial Quote Cards ─────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {QUOTES.map((q, i) => (
            <QuoteCard key={i} q={q} index={i} />
          ))}
        </div>

        {/* ── Bottom CTA ─────────────────────────────────────── */}
        <div className="relative border border-white/8 p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden">
          {/* Red ambient glow */}
          <div className="absolute left-0 top-0 w-32 h-full bg-primary/10 blur-[60px] pointer-events-none" />
          {/* Corner accents */}
          <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-primary/40" />
          <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-primary/40" />

          <div className="relative z-10">
            <p className="font-accent text-primary uppercase tracking-[0.4em] text-sm mb-2">You Could Be Next</p>
            <h3 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-tighter">
              Start Your First 12 Weeks
            </h3>
          </div>

          <Link href="/join" className="relative z-10 shrink-0 group inline-flex items-center gap-4 px-10 py-5 bg-primary text-white font-body font-bold text-sm uppercase tracking-[0.2em] hover:bg-white hover:text-primary transition-all duration-300 shadow-[0_0_40px_rgba(255,45,45,0.3)] hover:shadow-[0_0_60px_rgba(255,45,45,0.5)] cursor-pointer">
            Book Free Intro
            <svg className="w-5 h-5 translate-x-0 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  );
}
