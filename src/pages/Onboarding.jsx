const baseInputClass =
  'w-full rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--text)] outline-none'

export function Onboarding({ step, values, onChange, onNext }) {
  const progress = `${(step / 3) * 100}%`

  const setField = (field, value) => onChange((current) => ({ ...current, [field]: value }))

  return (
    <div className="mx-auto w-full max-w-[720px] px-6 py-20">
      <div className="rounded-2xl bg-[var(--card)] p-6 shadow-sm">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Step {step} of 3</p>
        <div className="mt-3 h-2 rounded-full bg-[#F1ECEA]">
          <div className="h-full rounded-full bg-[var(--primary)] transition-all" style={{ width: progress }} />
        </div>

        {step === 1 ? (
          <div className="mt-6 space-y-4">
            <h2 className="text-2xl font-semibold text-[var(--text)]">Basic Info</h2>
            <input
              className={baseInputClass}
              placeholder="Name"
              value={values.name}
              onChange={(event) => setField('name', event.target.value)}
            />
            <input
              className={baseInputClass}
              placeholder="Age"
              value={values.age}
              onChange={(event) => setField('age', event.target.value)}
            />
            <input
              className={baseInputClass}
              placeholder="Gender"
              value={values.gender}
              onChange={(event) => setField('gender', event.target.value)}
            />
            <input
              className={baseInputClass}
              placeholder="Looking for"
              value={values.lookingFor}
              onChange={(event) => setField('lookingFor', event.target.value)}
            />
          </div>
        ) : null}

        {step === 2 ? (
          <div className="mt-6 space-y-4">
            <h2 className="text-2xl font-semibold text-[var(--text)]">Photos</h2>
            <p className="text-sm text-[var(--muted)]">Upload 1 to 3 photos.</p>
            <input
              className={baseInputClass}
              type="file"
              accept="image/*"
              multiple
              onChange={(event) => setField('photos', Array.from(event.target.files || []).slice(0, 3))}
            />
            <p className="text-sm text-[var(--muted)]">{values.photos.length} file(s) selected</p>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="mt-6 space-y-4">
            <h2 className="text-2xl font-semibold text-[var(--text)]">Bio</h2>
            <textarea
              className={`${baseInputClass} min-h-[140px] resize-none`}
              maxLength={150}
              placeholder="Write a short bio..."
              value={values.bio}
              onChange={(event) => setField('bio', event.target.value)}
            />
            <p className="text-sm text-[var(--muted)]">{values.bio.length}/150</p>
          </div>
        ) : null}

        <button
          type="button"
          onClick={onNext}
          className="mt-6 w-full rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-white"
        >
          {step === 3 ? 'Finish' : 'Continue'}
        </button>
      </div>
    </div>
  )
}
