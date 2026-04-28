"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    num: "01",
    title: "Train once.\nRecreate forever.",
    sub: "Upload 5–10 photos. Your AI model is trained in minutes and lives in your account — ready to generate any look, any time, without another shoot.",
    gradientFrom: "from-violet-500/15",
  },
  {
    num: "02",
    title: "Humans &\npets welcome.",
    sub: "Your face, your dog, your cat. Every AI twin is unique and capable of generating any creative scenario you can describe.",
    gradientFrom: "from-magenta/15",
  },
  {
    num: "03",
    title: "No photoshoot.\nNo studio.",
    sub: "Turn a casual selfie into a cinematic portrait, a magazine cover, or a fantasy character — without leaving your couch.",
    gradientFrom: "from-amber-500/15",
  },
  {
    num: "04",
    title: "30 seconds\nper image.",
    sub: "Type a prompt, pick a style, hit generate. Your photo is ready to download and share before you finish your coffee.",
    gradientFrom: "from-violet-500/15",
  },
];

// Each card gets a genuinely different entrance animation
const motionConfig = [
  // 01: slide from left + counter-tilt straightens
  {
    initial: { opacity: 0, x: -64, rotate: -4 },
    animate: { opacity: 1, x: 0, rotate: 0 },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
  // 02: spring scale-up from 75%
  {
    initial: { opacity: 0, scale: 0.75 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.7, ease: [0.34, 1.4, 0.64, 1] },
  },
  // 03: slide from right + clockwise tilt straightens
  {
    initial: { opacity: 0, x: 64, rotate: 4 },
    animate: { opacity: 1, x: 0, rotate: 0 },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
  // 04: rise from below with slight overshoot
  {
    initial: { opacity: 0, y: 56 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, ease: [0.34, 1.2, 0.64, 1] },
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 max-w-xl">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            Why edde
          </p>
          <h2 className="font-display mt-3 text-4xl sm:text-6xl leading-tight">
            Built for the{" "}
            <span className="italic text-edde-gradient">moment</span> you want
            to share.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {features.map((f, i) => (
            <FeatureCard key={f.num} feature={f} config={motionConfig[i]} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  config,
}: {
  feature: (typeof features)[0];
  config: (typeof motionConfig)[0];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={config.initial}
      animate={inView ? config.animate : config.initial}
      transition={config.transition}
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-8 sm:p-10`}
    >
      {/* Subtle directional color wash */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${feature.gradientFrom} to-transparent opacity-70`}
      />

      {/* Ghost number in background */}
      <span className="pointer-events-none absolute right-4 top-2 select-none font-display text-[9rem] leading-none text-white/[0.035]">
        {feature.num}
      </span>

      <div className="relative">
        <p className="font-display text-3xl sm:text-4xl leading-[1.1] whitespace-pre-line">
          {feature.title}
        </p>
        <p className="mt-5 text-sm leading-relaxed text-white/50">
          {feature.sub}
        </p>
      </div>
    </motion.div>
  );
}
