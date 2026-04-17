import { Heart, MoveRight } from 'lucide-react'
import { Chip } from '../components/ui/Chip'

export function MatchesScreen({ matches, onOpenChat }) {
  return (
    <div className="rounded-[34px] border border-white/65 bg-white/78 p-5 shadow-[0_30px_80px_rgba(77,44,47,0.08)] sm:p-6">
      <p className="text-xs uppercase tracking-[0.22em] text-[#AA7D81]">Your people</p>
      <h1 className="mt-2 font-display text-[30px] leading-none text-[#2C2226] sm:text-[38px]">Matches with a shared mood.</h1>

      <div className="mt-6 rounded-[30px] bg-[linear-gradient(135deg,rgba(232,93,117,0.16),rgba(247,198,184,0.16))] p-5 ring-1 ring-white/65">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-white/80 p-3 text-[#B93C5A]">
            <Heart size={18} fill="currentColor" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#3E2F34]">{matches.length} meaningful connections</p>
            <p className="text-xs text-[#7E6A6E]">Intent, vibe, and attraction aligned.</p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-2">
        {matches.map((match) => (
          <button
            key={match.id}
            type="button"
            onClick={() => onOpenChat(match)}
            className="flex w-full items-center gap-4 rounded-[28px] bg-white/82 p-4 text-left ring-1 ring-[#EEE1DA] transition hover:-translate-y-0.5"
          >
            <div className="relative h-16 w-16 rounded-[22px] bg-[linear-gradient(135deg,#F5C1BF,#F8EEE7)]">
              {match.online ? (
                <span className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#3F6B61]" />
              ) : null}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-semibold text-[#352A2E]">
                  {match.name}, {match.age}
                </p>
                <p className="text-xs text-[#8C767A]">{match.status}</p>
              </div>
              <p className="mt-1 text-sm text-[#706166]">{match.preview}</p>
              <div className="mt-3">
                <Chip>Send first hello</Chip>
              </div>
            </div>
            <MoveRight size={18} className="text-[#B05667]" />
          </button>
        ))}
      </div>
    </div>
  )
}
