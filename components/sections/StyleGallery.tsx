"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { styleTiles } from "@/lib/data";

const PLATFORMS = [
  { name: "Instagram",  hint: "Square & portrait posts" },
  { name: "TikTok",     hint: "Vertical content & thumbnails" },
  { name: "LinkedIn",   hint: "Professional imagery & banners" },
  { name: "Pinterest",  hint: "Tall visual pins & boards" },
];

export default function StyleGallery() {
  const [activeIdx, setActiveIdx] = useState(0);

  // Auto-cycle platforms every 2 s
  useEffect(() => {
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % PLATFORMS.length);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  const active = PLATFORMS[activeIdx];

  return (
    <section id="gallery" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            Style gallery
          </p>

          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-4xl sm:text-6xl leading-tight">
              Any platform.{" "}
              <span className="italic text-edde-gradient">Any style.</span>
            </h2>

            {/* Auto-updating hint */}
            <div className="h-5 shrink-0">
              <AnimatePresence mode="wait">
                <motion.p
                  key={active.name}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.22 }}
                  className="text-sm text-white/45"
                >
                  {active.hint}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Platform indicators — highlight cycles automatically */}
          <div className="mt-5 flex flex-wrap gap-2">
            {PLATFORMS.map((p, i) => (
              <motion.button
                key={p.name}
                onClick={() => setActiveIdx(i)}
                animate={
                  i === activeIdx
                    ? { opacity: 1 }
                    : { opacity: 0.45 }
                }
                transition={{ duration: 0.3 }}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors duration-300 ${
                  i === activeIdx
                    ? "border-transparent bg-edde-gradient text-white"
                    : "border-white/15 bg-white/[0.04] text-white/55 hover:border-white/25 hover:text-white/80"
                }`}
              >
                {p.name}
              </motion.button>
            ))}
          </div>
        </div>

        {/*
          Asymmetric 5-col mosaic:
          Row 1: [Cinematic ×3] [Realistic ×2 spanning both rows]
          Row 2: [Artistic ×2]  [Minimal ×1]  [Realistic cont.]
        */}
        <div
          className="grid grid-cols-5 gap-3"
          style={{ gridTemplateRows: "290px 290px" }}
        >
          <StyleCard tile={styleTiles[0]} index={0} style={{ gridColumn: "1 / 4", gridRow: "1 / 2" }} />
          <StyleCard tile={styleTiles[1]} index={1} style={{ gridColumn: "4 / 6", gridRow: "1 / 3" }} />
          <StyleCard tile={styleTiles[2]} index={2} style={{ gridColumn: "1 / 3", gridRow: "2 / 3" }} />
          <StyleCard tile={styleTiles[3]} index={3} style={{ gridColumn: "3 / 4", gridRow: "2 / 3" }} />
        </div>
      </div>
    </section>
  );
}

function StyleCard({
  tile,
  index,
  style,
}: {
  tile: { label: string; image: string };
  index: number;
  style: React.CSSProperties;
}) {
  return (
    <motion.a
      href="#pricing"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-white/10"
      style={style}
    >
      <img
        src={tile.image}
        alt={tile.label}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

      <div className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="rounded-full border border-white/25 bg-black/60 px-5 py-2 text-[11px] uppercase tracking-widest text-white backdrop-blur-sm">
          Try this style
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-4 px-5">
        <p className="font-display text-xl text-white sm:text-2xl">{tile.label}</p>
      </div>
    </motion.a>
  );
}
