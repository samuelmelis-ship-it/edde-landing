"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Upload your photos",
    sub: "Upload 5\u201310 photos of yourself or your pet. We\u2019ll train your unique AI model in minutes \u2014 no studio, no fuss.",
  },
  {
    num: "02",
    title: "Pick your style",
    sub: "Choose from cinematic, realistic, artistic, or minimal. Or write your own prompt \u2014 the creative control is yours.",
  },
  {
    num: "03",
    title: "Generate & share",
    sub: "Get your photo in 30 seconds. Download it, share it, or keep creating \u2014 your AI twin is always ready.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32">
      {/* Subtle background flow indicator — connects the three steps visually */}
      <div className="pointer-events-none absolute inset-x-0 top-[55%] mx-auto hidden h-px max-w-[55%] md:block bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 max-w-xl">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            How it works
          </p>
          <h2 className="font-display mt-3 text-4xl sm:text-6xl leading-tight">
            Three steps to{" "}
            <span className="italic text-edde-gradient">your AI twin</span>.
          </h2>
          <p className="mt-4 text-sm text-white/40">
            From photos to pixels in under 15 minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-8 sm:p-10 transition-colors duration-300 hover:border-white/20"
            >
              {/* Step badge */}
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/55">
                Step {step.num}
              </span>

              <div className="mt-6">
                <p className="font-display text-3xl sm:text-4xl leading-[1.1]">
                  {step.title}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-white/50">
                  {step.sub}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 flex flex-col items-center gap-3 text-center"
        >
          <a
            href="#pricing"
            className="inline-flex items-center justify-center rounded-full bg-edde-gradient px-8 py-4 text-base font-medium text-white transition-transform hover:scale-[1.03]"
          >
            Start your free trial
          </a>
          <p className="text-xs text-white/30">7 days free &middot; No card required</p>
        </motion.div>
      </div>
    </section>
  );
}
