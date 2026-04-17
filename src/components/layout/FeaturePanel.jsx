export function FeaturePanel({ eyebrow, title, body, tone = 'rose' }) {
  const tones = {
    rose: 'bg-[linear-gradient(135deg,rgba(232,93,117,0.12),rgba(255,255,255,0.7))]',
    sand: 'bg-[linear-gradient(135deg,rgba(247,198,184,0.22),rgba(255,255,255,0.75))]',
    mint: 'bg-[linear-gradient(135deg,rgba(63,107,97,0.12),rgba(255,255,255,0.7))]',
  }

  return (
    <div className={`rounded-[28px] p-5 ring-1 ring-white/75 backdrop-blur-md ${tones[tone]}`}>
      <p className="text-xs uppercase tracking-[0.22em] text-[#A57A7E]">{eyebrow}</p>
      <h3 className="mt-3 font-display text-xl text-[#2E2327]">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[#6E5B60]">{body}</p>
    </div>
  )
}
