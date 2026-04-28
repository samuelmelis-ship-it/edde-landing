"use client";

import { motion, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { creations } from "@/lib/data";

// Duplicate cards so the strip loops seamlessly
const CARDS = [...creations, ...creations];

export default function CreationsWall() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const isDraggingRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    let rafId: number;

    const tick = () => {
      if (!isDraggingRef.current) {
        const strip = stripRef.current;
        const container = containerRef.current;
        if (strip && container) {
          const halfWidth = strip.scrollWidth / 2; // width of one copy
          const current = x.get();

          if (current <= -halfWidth) {
            // Seamless reset: jump forward by one copy-width — visually identical
            x.set(current + halfWidth);
          } else {
            // Very slow drift: ~21 px/s at 60 fps
            x.set(current - 0.35);
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [x]);

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* Distinct section atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-violet-500/[0.05] via-transparent to-magenta/[0.05]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Header */}
      <div className="mx-auto mb-12 max-w-7xl px-6">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">
              Made with edde
            </p>
            <h2 className="font-display mt-3 text-4xl sm:text-6xl leading-tight">
              The wall keeps{" "}
              <span className="italic text-edde-gradient">growing</span>.
            </h2>
          </div>
          <p className="hidden select-none text-sm text-white/30 md:block">
            ← drag to explore →
          </p>
        </div>
      </div>

      {/* Horizontal scroll strip — auto-scrolls + draggable */}
      <div
        ref={containerRef}
        className={`overflow-hidden select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <motion.div
          ref={stripRef}
          drag="x"
          dragConstraints={containerRef}
          dragElastic={0.05}
          dragMomentum
          style={{ x }}
          onDragStart={() => {
            isDraggingRef.current = true;
            setIsDragging(true);
          }}
          onDragEnd={() => {
            isDraggingRef.current = false;
            setIsDragging(false);
          }}
          className="flex w-max gap-3 px-6 pb-2"
        >
          {CARDS.map((c, i) => (
            <div
              key={`${c.image}-${i}`}
              className="group relative h-[400px] w-[268px] flex-none overflow-hidden rounded-2xl border border-white/10"
            >
              <img
                src={c.image}
                alt=""
                draggable={false}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              {/* Prompt on hover */}
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="p-4">
                  <p className="text-[9px] uppercase tracking-widest text-white/40">
                    prompt
                  </p>
                  <p className="font-display mt-1 text-sm leading-snug text-white">
                    "{c.prompt}"
                  </p>
                </div>
              </div>
              <span className="pointer-events-none absolute right-2 top-2 rounded-full bg-black/40 px-2 py-0.5 text-[8px] uppercase tracking-wider text-white/50 backdrop-blur">
                edde
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-10 flex justify-center">
        <a
          href="#pricing"
          className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm text-white/70 transition hover:bg-white/[0.08] hover:text-white"
        >
          Make yours →
        </a>
      </div>
    </section>
  );
}
