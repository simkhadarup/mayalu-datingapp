import { Heart, X } from 'lucide-react'
import { ProfileCard } from './ProfileCard'

export function SwipeDeck({ profile, onPass, onLike }) {
  return (
    <div className="relative">
      <div className="absolute inset-x-5 top-4 h-full rounded-[30px] bg-white/35 blur-sm" />
      <div className="absolute inset-x-3 top-2 h-full rounded-[30px] bg-white/55" />
      <div className="relative animate-[floatCard_6s_ease-in-out_infinite]">
        <ProfileCard profile={profile} />
      </div>

      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={onPass}
          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#6E5A60] shadow-[0_18px_32px_rgba(110,90,96,0.12)] ring-1 ring-[#E9D7D0] transition hover:-translate-y-0.5"
        >
          <X size={22} />
        </button>
        <button
          type="button"
          onClick={onLike}
          className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[linear-gradient(135deg,#E85D75_0%,#C64666_100%)] text-white shadow-[0_18px_38px_rgba(198,70,102,0.35)] transition hover:-translate-y-0.5 hover:scale-105"
        >
          <Heart size={24} fill="currentColor" />
        </button>
      </div>
    </div>
  )
}
