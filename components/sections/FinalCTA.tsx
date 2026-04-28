"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { creations } from "@/lib/data";

const POST_IDEAS = [
  "me as a film noir detective",
  "my golden retriever at a gala",
  "me on the cover of Vogue",
  "my cat as a Renaissance noble",
  "us in Santorini, golden hour",
];

export default function FinalCTA() {
  const ambient = creations.slice(0, 8);
  const [ideaIndex, setIdeaIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIdeaIndex((i) => (i + 1) % POST_IDEAS.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden py-32 sm:py-44">
      {/* Background */}
      <div className="absolute inset-0 bg-edde-mesh opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink-900/40 to-ink-900" />

      {/* Floating ambient thumbnails */}
      {ambient.map((c, i) => (
        <motion.div
          key={c.image + i}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.28, 0.28, 0] }}
          transition={{
            duration: 8,
            delay: i * 0.7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute hidden md:block"
          style={{
            left: `${[6, 18, 78, 88, 12, 70, 30, 84][i]}%`,
            top: `${[20, 70, 22, 60, 78, 12, 48, 80][i]}%`,
            width: 110 - (i % 3) * 18,
            height: 140 - (i % 3) * 22,
          }}
        >
          <div className="h-full w-full overflow-hidden rounded-2xl border border-white/10">
            <img src={c.image} alt="" className="h-full w-full object-cover" />
          </div>
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-5xl sm:text-7xl md:text-8xl leading-[0.95]"
        >
          Your next post is{" "}
          <span className="italic text-edde-gradient">
            one prompt
            <br className="hidden sm:block" /> away.
          </span>
        </motion.h2>

        {/* Cycling post-idea card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mx-auto mt-10 max-w-sm rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 text-left backdrop-blur-sm"
        >
          <p className="text-[10px] uppercase tracking-widest text-white/30">
            Post idea
          </p>
          {/* Fixed-height overflow clip so swap is seamless */}
          <div className="mt-2 overflow-hidden" style={{ height: "1.65rem" }}>
            <AnimatePresence mode="wait">
              <motion.p
                key={ideaIndex}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[1.1rem] leading-none text-white/85"
              >
                "{POST_IDEAS[ideaIndex]}"
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.28 }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <a
            href="#pricing"
            className="inline-flex items-center justify-center rounded-full bg-edde-gradient px-10 py-5 text-base font-medium text-white transition-transform hover:scale-[1.03]"
          >
            Create it free →
          </a>
          <p className="text-xs text-white/30">7 days free · No card required</p>
        </motion.div>
      </div>
    </section>
  );
}
