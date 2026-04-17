export function AuthPanel({ onContinue }) {
  return (
    <section className="rounded-2xl bg-[var(--card)] p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-[var(--text)]">Create your account</h2>
      <div className="mt-4 flex flex-col gap-4">
        <button
          type="button"
          onClick={onContinue}
          className="w-full rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#D94D66]"
        >
          Continue with Phone
        </button>
        <button
          type="button"
          onClick={onContinue}
          className="w-full rounded-xl bg-[#F2EFEE] px-4 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-[#EBE7E5]"
        >
          Continue with Google
        </button>
        <button
          type="button"
          onClick={onContinue}
          className="w-full rounded-xl bg-[#F2EFEE] px-4 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-[#EBE7E5]"
        >
          Continue with Email
        </button>
      </div>
    </section>
  )
}
