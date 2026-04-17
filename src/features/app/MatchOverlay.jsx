import { Heart } from 'lucide-react'

export function MatchOverlay({ profile, onClose, onMessage }) {
  if (!profile) return null

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#1E1417]/45 p-6 backdrop-blur-md">
      <div className="w-full max-w-md rounded-[34px] bg-[linear-gradient(160deg,#FFF9F6,#F8E9E2)] p-6 text-center shadow-[0_30px_80px_rgba(39,23,27,0.28)]">
        <div className="mx-auto inline-flex h-16 w-16 animate-[pulseHeart_1.8s_ease-in-out_infinite] items-center justify-center rounded-full bg-[linear-gradient(135deg,#E85D75,#C64666)] text-white shadow-[0_18px_36px_rgba(198,70,102,0.3)]">
          <Heart size={28} fill="currentColor" />
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.26em] text-[#AD7B82]">New match</p>
        <h2 className="mt-2 font-display text-[34px] leading-none text-[#2B2024]">
          You and {profile.name}
          <span className="block text-[#B93C5A]">feel aligned.</span>
        </h2>
        <p className="mt-4 text-sm leading-6 text-[#715F63]">
          Your intent and vibe both leaned warm, thoughtful, and relationship-ready.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-white px-4 py-3 text-sm font-semibold text-[#6D565D] ring-1 ring-[#E8D7D1]"
          >
            Keep browsing
          </button>
          <button
            type="button"
            onClick={onMessage}
            className="rounded-full bg-[linear-gradient(135deg,#E85D75,#C64666)] px-4 py-3 text-sm font-semibold text-white"
          >
            Say hello
          </button>
        </div>
      </div>
    </div>
  )
}
