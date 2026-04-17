import { Flame, MapPin, SlidersHorizontal, Sparkles, Star } from 'lucide-react'
import { SwipeDeck } from '../components/discover/SwipeDeck'
import { Chip } from '../components/ui/Chip'

export function DiscoverScreen({ profile, onLike, onPass }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_320px]">
      <div className="mayalu-card p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="mayalu-kicker">Discover</p>
            <h1 className="mayalu-title mt-2">Meet someone soft-hearted.</h1>
          </div>
          <button className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/75 text-[#6D535A] ring-1 ring-white/80">
            <SlidersHorizontal size={18} />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Chip active>Long-term love</Chip>
          <Chip>Kathmandu valley</Chip>
          <Chip>Festival person</Chip>
          <Chip>Thoughtful chats</Chip>
        </div>

        <div className="mt-6">
          <SwipeDeck profile={profile} onLike={onLike} onPass={onPass} />
        </div>
      </div>

      <aside className="hidden space-y-4 xl:block">
        <div className="mayalu-card bg-[linear-gradient(180deg,rgba(255,249,246,0.92),rgba(255,255,255,0.78))] p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-[#FCECEF] p-3 text-[#B4455E]">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#382D31]">Today's best signal</p>
              <p className="text-xs text-[#7B676B]">Profiles with clear intent feel more trustworthy.</p>
            </div>
          </div>
          <div className="mt-4 space-y-3 text-sm text-[#6D5B61]">
            <div className="flex items-center justify-between rounded-2xl bg-white/75 px-4 py-3">
              <span className="inline-flex items-center gap-2"><Flame size={15} /> Shared vibe</span>
              <strong className="text-[#B44660]">High</strong>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-white/75 px-4 py-3">
              <span className="inline-flex items-center gap-2"><MapPin size={15} /> Location fit</span>
              <strong className="text-[#3F6B61]">Nearby</strong>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-white/75 px-4 py-3">
              <span className="inline-flex items-center gap-2"><Star size={15} /> First date energy</span>
              <strong className="text-[#8B5A65]">Promising</strong>
            </div>
          </div>
        </div>

        <div className="mayalu-card p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A17B7F]">Why this layout works</p>
          <p className="mayalu-body mt-3">
            On desktop, MAYALU gives the card room to breathe while supporting context stays visible on the side. On mobile, the experience still collapses into a clean focused flow.
          </p>
        </div>
      </aside>
    </div>
  )
}
