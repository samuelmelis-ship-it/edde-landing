export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-sm text-white/40 md:flex-row">
        <div className="flex items-center gap-2.5">
          {/* Icon mark */}
          <img src="/logo_icon.svg" alt="edde" className="h-7 w-7 opacity-70" />
          <span className="font-display text-base text-white/60">edde</span>
        </div>
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href="/privacy" className="hover:text-white">Privacy</a>
          <a href="/terms" className="hover:text-white">Terms</a>
          <a href="/content-policy" className="hover:text-white">Content policy</a>
          <a href="/help" className="hover:text-white">Help</a>
        </nav>
        <p>© {new Date().getFullYear()} edde.ai</p>
      </div>
    </footer>
  );
}
