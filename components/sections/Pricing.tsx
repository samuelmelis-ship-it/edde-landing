"use client";

import { motion } from "framer-motion";
import { plans } from "@/lib/data";

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-14 max-w-xl">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            Pricing
          </p>
          <h2 className="font-display mt-3 text-4xl sm:text-6xl leading-tight">
            Simple plans.{" "}
            <span className="italic text-edde-gradient">Big possibilities.</span>
          </h2>
          <p className="mt-4 text-sm text-white/40">
            All plans start with a 7-day free trial. Cancel anytime.{" "}
            <span className="text-white/55">1 coin = 1 image generation.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`relative overflow-hidden rounded-3xl border p-7 ${
                plan.popular
                  ? "border-white/20 bg-white/[0.06]"
                  : "border-white/10 bg-white/[0.025]"
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <span className="absolute right-5 top-5 rounded-full bg-edde-gradient px-3 py-1 text-[10px] uppercase tracking-wider text-white">
                  Most popular
                </span>
              )}

              {/* Plan name + description */}
              <p className="font-display text-2xl">{plan.name}</p>
              <p className="mt-1 text-xs text-white/40">{plan.description}</p>

              {/* Price row */}
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-5xl text-edde-gradient">
                  {plan.price}
                </span>
                <span className="text-sm text-white/40">{plan.cadence}</span>
                {plan.originalPrice && (
                  <span className="text-sm text-white/25 line-through">
                    {plan.originalPrice}
                  </span>
                )}
              </div>

              {/* Discount badge */}
              {plan.discount && (
                <span className="mt-2 inline-block rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-xs text-white/55">
                  {plan.discount} off
                </span>
              )}

              {/* Coins block */}
              <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-[10px] uppercase tracking-widest text-white/30">
                  Monthly coins
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <p className="font-display text-4xl">{plan.coins}</p>
                  <span className="text-xs text-white/30">coins</span>
                </div>
                <p className="mt-0.5 text-xs text-white/30">
                  = {plan.coins} image generations / month
                </p>
              </div>

              {/* CTA */}
              <a
                href="#"
                className={`mt-5 block rounded-full px-6 py-3 text-center text-sm transition ${
                  plan.popular
                    ? "bg-edde-gradient text-white hover:opacity-90"
                    : "border border-white/15 bg-white/[0.04] text-white/75 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
