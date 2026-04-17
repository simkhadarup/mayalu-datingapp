import { Camera, PencilLine, Settings, ShieldCheck } from 'lucide-react'
import { Chip } from '../components/ui/Chip'
import { PrimaryButton } from '../components/ui/PrimaryButton'

export function ProfileScreen({ profileTone, profileIntent, profileVibe }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_320px]">
      <div className="flex flex-col rounded-[34px] border border-white/65 bg-white/78 p-5 shadow-[0_30px_80px_rgba(77,44,47,0.08)] sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#AA7D81]">Your profile</p>
            <h1 className="mt-2 font-display text-[30px] leading-none text-[#2C2226]">Soft, clear, and very human.</h1>
          </div>
          <button className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-[#6D535A] ring-1 ring-[#EADDD5]">
            <Settings size={18} />
          </button>
        </div>

        <div className="mt-6 rounded-[34px] bg-[linear-gradient(160deg,#F2B8B5,#F6E2D8_55%,#FFF9F4)] p-5 shadow-[0_30px_60px_rgba(116,74,74,0.14)]">
          <div className="flex items-start justify-between">
            <div className="h-24 w-24 rounded-[28px] bg-white/55" />
            <button className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-xs font-semibold text-[#6C4E56] ring-1 ring-white/80">
              <Camera size={14} />
              Edit photos
            </button>
          </div>
          <h2 className="mt-5 font-display text-[32px] leading-none text-[#2F2427]">Sanisha, 25</h2>
          <p className="mt-3 text-sm leading-6 text-[#5F4B50]">
            A balanced profile that feels romantic, polished, and easy to trust. Enough personality to stand out, enough softness to invite conversation.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Chip active>{profileTone}</Chip>
            <Chip>{profileIntent}</Chip>
            <Chip>{profileVibe}</Chip>
          </div>
        </div>

        <div className="mt-5 rounded-[28px] bg-white/86 p-5 ring-1 ring-[#EDE0D9]">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#382D31]">Profile details</p>
            <button className="inline-flex items-center gap-2 text-sm font-medium text-[#B24D61]">
              <PencilLine size={16} />
              Edit
            </button>
          </div>
          <div className="mt-4 space-y-4 text-sm text-[#6F5F63]">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#A38587]">About</p>
              <p className="mt-1 leading-6">Looking for a kind, emotionally mature connection with humor, warmth, and real intent.</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#A38587]">Interests</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Chip>Cafe evenings</Chip>
                <Chip>Road trips</Chip>
                <Chip>Live music</Chip>
                <Chip>Dashain energy</Chip>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-[28px] bg-[#EEF4F1] p-5 text-[#3C5E56]">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-white/80 p-2.5">
              <ShieldCheck size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold">Safety feels premium here</p>
              <p className="mt-1 text-sm leading-6">
                Profile verification, reporting, and privacy settings should stay visible without making the app feel anxious.
              </p>
            </div>
          </div>
        </div>

        <PrimaryButton variant="ghost" className="mt-auto w-full">
          Preview public profile
        </PrimaryButton>
      </div>

      <aside className="space-y-4">
        <div className="rounded-[30px] border border-white/65 bg-[linear-gradient(180deg,rgba(255,249,246,0.92),rgba(255,255,255,0.82))] p-5 shadow-[0_24px_60px_rgba(77,44,47,0.08)]">
          <p className="text-xs uppercase tracking-[0.22em] text-[#A57A7E]">Profile quality</p>
          <h3 className="mt-3 font-display text-2xl text-[#2E2327]">Strong first impression</h3>
          <p className="mt-3 text-sm leading-7 text-[#6E5B60]">
            Clear intent, consistent tone, and gentle detail make this profile feel more relationship-ready.
          </p>
        </div>
        <div className="rounded-[30px] border border-white/65 bg-white/78 p-5 shadow-[0_24px_60px_rgba(77,44,47,0.08)]">
          <p className="text-sm font-semibold text-[#3E3136]">Recommended next polish</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Chip>One candid photo</Chip>
            <Chip>Add a voice prompt</Chip>
            <Chip>Shorter opening line</Chip>
          </div>
        </div>
      </aside>
    </div>
  )
}
