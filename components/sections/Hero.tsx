"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { heroPortraits } from "@/lib/data";

const DRIFTER_POOL = [
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1601412436009-d964bd02edbc?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=500&q=80",
];

// Each slot has a unique updateDelay so images swap at different times —
// no two thumbnails change simultaneously.
const DRIFTER_SLOTS = [
  { x: 7,  y: 16, size: 150, updateDelay: 200  },
  { x: 16, y: 68, size: 118, updateDelay: 750  },
  { x: 77, y: 26, size: 142, updateDelay: 80   },
  { x: 87, y: 62, size: 104, updateDelay: 520  },
  { x: 10, y: 42, size: 132, updateDelay: 980  },
  { x: 83, y: 10, size: 92,  updateDelay: 360  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % heroPortraits.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-edde-mesh opacity-80 pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-[60vh] bg-edde-radial pointer-events-none" />

      {/* Surrounding thumbnails — each manages its own staggered image swap */}
      {DRIFTER_SLOTS.map((slot, i) => (
        <DriftingThumb
          key={i}
          imageIndex={index}
          slotIndex={i}
          x={slot.x}
          y={slot.y}
          size={slot.size}
          updateDelay={slot.updateDelay}
        />
      ))}

      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/70 backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-magenta opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-magenta" />
          </span>
          Free 7-day trial · No card required
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display mt-8 text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-tight"
        >
          One you. <br className="hidden sm:block" />
          <span className="italic text-edde-gradient">Infinite worlds.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-base sm:text-lg text-white/60"
        >
          Train your AI twin in 15 minutes. Generate yourself — or your pet —
          as anyone, anywhere. In 30 seconds.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-12 h-[320px] w-[320px] sm:h-[420px] sm:w-[420px]"
        >
          <div className="relative h-full w-full overflow-hidden rounded-full border border-white/10 shadow-2xl">
            <AnimatePresence mode="popLayout">
              <motion.img
                key={heroPortraits[index]}
                src={heroPortraits[index]}
                alt=""
                initial={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.97, filter: "blur(8px)" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>

            <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] tracking-wider text-white/80 backdrop-blur"
                >
                  STYLE {String(index + 1).padStart(2, "0")} /{" "}
                  {String(heroPortraits.length).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <a
            href="#pricing"
            className="inline-flex items-center justify-center rounded-full bg-edde-gradient px-8 py-4 text-base font-medium text-white transition-transform hover:scale-[1.03]"
          >
            Start your free trial
          </a>
          <a
            href="#gallery"
            className="text-sm text-white/60 underline-offset-4 hover:text-white hover:underline"
          >
            Or peek at what users are creating →
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-white/40"
        >
          <span>1,000+ models trained</span>
          <span className="hidden sm:inline">·</span>
          <span>5,000+ images generated</span>
          <span className="hidden sm:inline">·</span>
          <span>30-second average render</span>
        </motion.div>
      </div>
    </section>
  );
}

// Each DriftingThumb independently watches `imageIndex` and updates its
// displayed image after its own `updateDelay` — so no two thumbnails swap
// at the same time, and the crossfade is slow and smooth.
function DriftingThumb({
  imageIndex,
  slotIndex,
  x,
  y,
  size,
  updateDelay,
}: {
  imageIndex: number;
  slotIndex: number;
  x: number;
  y: number;
  size: number;
  updateDelay: number;
}) {
  const [displayedIndex, setDisplayedIndex] = useState(imageIndex);

  useEffect(() => {
    const t = setTimeout(() => setDisplayedIndex(imageIndex), updateDelay);
    return () => clearTimeout(t);
  }, [imageIndex, updateDelay]);

  const src =
    DRIFTER_POOL[(displayedIndex * 6 + slotIndex) % DRIFTER_POOL.length];

  return (
    <motion.div
      className="pointer-events-none absolute hidden md:block"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
      initial={{ opacity: 0, y: 20, scale: 0.88 }}
      animate={{ opacity: 0.58, y: 0, scale: 1 }}
      transition={{
        duration: 1.0,
        delay: slotIndex * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {/* Slow ambient drift — independent of the image swap */}
      <motion.div
        className="h-full w-full"
        animate={{ y: [0, -12, 0] }}
        transition={{
          duration: 7 + slotIndex * 0.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 shadow-xl">
          <AnimatePresence mode="wait">
            <motion.img
              key={src}
              src={src}
              alt=""
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      </motion.div>
    </motion.div>
  );
}
