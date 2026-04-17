export function Hero({ onGetStarted }) {
  return (
    <section className="space-y-4">
      <h1 className="max-w-[500px] text-5xl font-semibold leading-tight text-[var(--text)]">
        A dating site that feels intimate, modern, and calm.
      </h1>
      <p className="max-w-[500px] text-base leading-7 text-[var(--muted)]">
        MAYALU helps people connect with warmth and intention. Less noise, clearer profiles, and conversations that feel natural.
      </p>
      <button
        type="button"
        onClick={onGetStarted}
        className="rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#D94D66]"
      >
        Get Started
      </button>
    </section>
  )
}
