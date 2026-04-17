export function SwipeCard({ profile, swipeState }) {
  const motionClass =
    swipeState === 'right'
      ? 'translate-x-14 rotate-6 opacity-0'
      : swipeState === 'left'
        ? '-translate-x-14 -rotate-6 opacity-0'
        : 'translate-x-0 rotate-0 opacity-100'

  return (
    <article
      className={`w-full max-w-[350px] rounded-2xl bg-[var(--card)] p-4 shadow-sm transition duration-200 ${motionClass}`}
    >
      <div className={`h-[380px] rounded-2xl ${profile.image}`} />
      <div className="mt-4 space-y-2">
        <h3 className="text-xl font-semibold text-[var(--text)]">
          {profile.name}, {profile.age}
        </h3>
        <p className="text-sm text-[var(--muted)]">{profile.location}</p>
        <p className="text-sm leading-6 text-[var(--text)]">{profile.bio}</p>
      </div>
    </article>
  )
}
