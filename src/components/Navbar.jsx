import { Heart } from 'lucide-react'

export function Navbar({ onLogin }) {
  return (
    <header className="border-b border-[var(--border)] bg-white/90">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 py-4">
        <div className="inline-flex items-center gap-2">
          <Heart size={18} className="text-[var(--primary)]" fill="currentColor" />
          <span className="text-lg font-semibold tracking-wide text-[var(--text)]">MAYALU</span>
        </div>
        <button
          type="button"
          onClick={onLogin}
          className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:bg-[#F7F3F1]"
        >
          Login
        </button>
      </div>
    </header>
  )
}
