import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-20 border-b border-white/10 bg-[#070816]/60 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="font-display text-lg font-black tracking-[0.18em] text-cyan-200 neon-text">
          TECH NINJA
        </Link>
        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/70 sm:flex">
          Memory Challenge
        </div>
      </nav>
    </header>
  );
}
