import { Mountain, ShieldCheck, Stars } from 'lucide-react'
import { DiscoverScreen } from '../../screens/DiscoverScreen'
import { MatchesScreen } from '../../screens/MatchesScreen'
import { ChatScreen } from '../../screens/ChatScreen'
import { ProfileScreen } from '../../screens/ProfileScreen'
import { AppScreenFrame } from './AppScreenFrame'
import { MatchOverlay } from './MatchOverlay'

export function AppWorkspace({
  activeTab,
  setActiveTab,
  currentProfile,
  handleLike,
  handlePass,
  matches,
  openChat,
  selectedMatch,
  messages,
  profileTone,
  profileIntent,
  profileVibe,
  matchOverlay,
  closeMatchOverlay,
  jumpToChatFromMatch,
}) {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
      <section className="relative">
        {activeTab === 'discover' ? (
          <AppScreenFrame activeTab={activeTab} onTabChange={setActiveTab}>
            <DiscoverScreen profile={currentProfile} onLike={handleLike} onPass={handlePass} />
          </AppScreenFrame>
        ) : null}

        {activeTab === 'matches' ? (
          <AppScreenFrame activeTab={activeTab} onTabChange={setActiveTab}>
            <MatchesScreen matches={matches} onOpenChat={openChat} />
          </AppScreenFrame>
        ) : null}

        {activeTab === 'chat' ? (
          <AppScreenFrame activeTab={activeTab} onTabChange={setActiveTab} hideNav>
            <ChatScreen
              selectedMatch={selectedMatch}
              messages={messages}
              onBack={() => setActiveTab('matches')}
            />
          </AppScreenFrame>
        ) : null}

        {activeTab === 'profile' ? (
          <AppScreenFrame activeTab={activeTab} onTabChange={setActiveTab}>
            <ProfileScreen
              profileTone={profileTone}
              profileIntent={profileIntent}
              profileVibe={profileVibe}
            />
          </AppScreenFrame>
        ) : null}

        <MatchOverlay
          profile={matchOverlay}
          onClose={closeMatchOverlay}
          onMessage={jumpToChatFromMatch}
        />
      </section>

      <aside className="hidden xl:block">
        <div className="space-y-4">
          <div className="rounded-[32px] border border-white/65 bg-white/80 p-5 shadow-[0_24px_60px_rgba(77,44,47,0.08)]">
            <div className="flex items-center gap-3 text-[#3F6B61]">
              <ShieldCheck size={18} />
              <span className="text-sm font-semibold">Trust elements</span>
            </div>
            <div className="mt-4 space-y-3 text-sm text-[#6D5B61]">
              <p className="rounded-2xl bg-[#EFF5F1] px-4 py-3">Visible intent tags</p>
              <p className="rounded-2xl bg-[#FFF5F4] px-4 py-3">Safer first conversation prompts</p>
              <p className="rounded-2xl bg-[#F7F1ED] px-4 py-3">Cleaner profile hierarchy</p>
            </div>
          </div>
          <div className="rounded-[32px] border border-white/65 bg-[linear-gradient(160deg,rgba(232,93,117,0.1),rgba(255,255,255,0.82))] p-5 shadow-[0_24px_60px_rgba(77,44,47,0.08)]">
            <div className="flex items-center gap-3 text-[#B64660]">
              <Mountain size={18} />
              <span className="text-sm font-semibold">MAYALU direction</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-[#6D5B61]">
              The web version balances softness and clarity, giving each screen enough space to feel designed while still keeping users focused on real actions.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/76 px-3 py-1.5 text-xs text-[#7A666A]">Desktop friendly</span>
              <span className="rounded-full bg-white/76 px-3 py-1.5 text-xs text-[#7A666A]">Mobile responsive</span>
              <span className="rounded-full bg-white/76 px-3 py-1.5 text-xs text-[#7A666A]">MVP focused</span>
            </div>
          </div>
          <div className="rounded-[32px] border border-white/65 bg-white/80 p-5 shadow-[0_24px_60px_rgba(77,44,47,0.08)]">
            <div className="flex items-center gap-3 text-[#CC875F]">
              <Stars size={18} />
              <span className="text-sm font-semibold">Current focus</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-[#6D5B61]">
              Clean interaction flow: landing, onboarding, swipe, match, and chat. Everything else stays secondary.
            </p>
          </div>
        </div>
      </aside>
    </div>
  )
}
