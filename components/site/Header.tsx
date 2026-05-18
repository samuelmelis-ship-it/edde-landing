"use client";

import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-3 mt-4 flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-ink-900/60 px-5 py-3 backdrop-blur-xl sm:mx-auto">
        <a href="/">
          {/* Full wordmark logo */}
          <img src="/logo_dark.svg" alt="edde" className="h-7 w-auto" />
        </a>
        <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
          <a href="#gallery" className="hover:text-white">Gallery</a>
          <a href="#how-it-works" className="hover:text-white">How it works</a>
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#pricing" className="hover:text-white">Pricing</a>
        </nav>
        <a
          href="#pricing"
          className="rounded-full bg-edde-gradient px-4 py-1.5 text-sm text-white"
        >
          Start free
        </a>
      </div>
    </motion.header>
  );
}
