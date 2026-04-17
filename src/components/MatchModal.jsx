export function MatchModal({ open, profile, onSayHello, onKeepBrowsing }) {
  if (!open || !profile) return null

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/25 p-6">
      <div className="w-full max-w-sm animate-[matchRise_240ms_ease-out] rounded-2xl bg-[var(--card)] p-6 text-center shadow-sm">
        <h2 className="text-3xl font-semibold text-[var(--text)]">It's a Match!</h2>
        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
          You and {profile.name} liked each other.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={onSayHello}
            className="rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-white"
          >
            Say Hello
          </button>
          <button
            type="button"
            onClick={onKeepBrowsing}
            className="rounded-xl bg-[#F2EFEE] px-4 py-3 text-sm font-semibold text-[var(--text)]"
          >
            Keep Browsing
          </button>
        </div>
      </div>
    </div>
  )
}
