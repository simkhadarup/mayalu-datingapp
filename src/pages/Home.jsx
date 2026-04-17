import { MessageCircle } from 'lucide-react'
import { SwipeCard } from '../components/SwipeCard'

export function Home({ profile, swipeState, onSkip, onLike, onOpenChat }) {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 py-20">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-[var(--text)]">Home</h1>
        <button
          type="button"
          onClick={onOpenChat}
          className="inline-flex items-center gap-2 rounded-xl bg-[#F2EFEE] px-4 py-2 text-sm font-semibold text-[var(--text)]"
        >
          <MessageCircle size={16} />
          Chat
        </button>
      </div>

      <div className="flex flex-col items-center gap-4">
        <SwipeCard profile={profile} swipeState={swipeState} />
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onSkip}
            className="h-14 w-14 rounded-full bg-[#F2EFEE] text-xl"
          >
            ❌
          </button>
          <button
            type="button"
            onClick={onLike}
            className="h-14 w-14 rounded-full bg-[var(--primary)] text-xl text-white"
          >
            ❤️
          </button>
        </div>
      </div>
    </div>
  )
}
