import { useMemo, useState } from 'react'
import { Landing } from './pages/Landing'
import { Onboarding } from './pages/Onboarding'
import { Home } from './pages/Home'
import { Chat } from './pages/Chat'
import { MatchModal } from './components/MatchModal'

const profileSeed = [
  {
    id: 1,
    name: 'Aastha',
    age: 24,
    location: 'Kathmandu',
    bio: 'Architect who loves old courtyards, soft music, and tea at sunset.',
    image: 'bg-[linear-gradient(160deg,#F7B7B4,#FCECE4)]',
    match: true,
  },
  {
    id: 2,
    name: 'Ritika',
    age: 25,
    location: 'Lalitpur',
    bio: 'Calm energy, meaningful conversations, and weekend gallery walks.',
    image: 'bg-[linear-gradient(160deg,#FFD8C4,#FFF3EA)]',
    match: false,
  },
  {
    id: 3,
    name: 'Sanisha',
    age: 23,
    location: 'Bhaktapur',
    bio: 'Reader, dancer, and the friend who always plans cozy cafe meetups.',
    image: 'bg-[linear-gradient(160deg,#F6C5CC,#FFF4F2)]',
    match: true,
  },
]

const initialMatches = [
  { id: 101, name: 'Ritika', status: 'Matched 2h ago' },
  { id: 102, name: 'Niruta', status: 'Matched yesterday' },
]

const initialMessages = [
  { id: 1, fromMe: false, text: 'Hi, your profile felt very calm and genuine.' },
  { id: 2, fromMe: true, text: 'Thank you. Yours felt warm and thoughtful too.' },
]

function App() {
  const [screen, setScreen] = useState('landing')
  const [onboarding, setOnboarding] = useState({
    name: '',
    age: '',
    gender: '',
    lookingFor: '',
    photos: [],
    bio: '',
  })
  const [onboardingStep, setOnboardingStep] = useState(1)
  const [deckIndex, setDeckIndex] = useState(0)
  const [swipeState, setSwipeState] = useState('idle')
  const [matches, setMatches] = useState(initialMatches)
  const [messages, setMessages] = useState(initialMessages)
  const [selectedMatch, setSelectedMatch] = useState(initialMatches[0])
  const [showMatchModal, setShowMatchModal] = useState(false)
  const [matchedProfile, setMatchedProfile] = useState(null)

  const currentProfile = useMemo(
    () => profileSeed[deckIndex % profileSeed.length],
    [deckIndex]
  )

  const goToOnboarding = () => setScreen('onboarding')

  const goToHome = () => {
    setScreen('home')
    setOnboardingStep(1)
  }

  const handleOnboardingNext = () => {
    if (onboardingStep === 3) {
      goToHome()
      return
    }
    setOnboardingStep((step) => step + 1)
  }

  const handleSwipe = (direction) => {
    setSwipeState(direction)
    window.setTimeout(() => {
      if (direction === 'right' && currentProfile.match) {
        const newMatch = {
          id: currentProfile.id,
          name: currentProfile.name,
          status: 'Matched just now',
        }
        setMatches((existing) => [newMatch, ...existing.filter((m) => m.id !== newMatch.id)])
        setSelectedMatch(newMatch)
        setMatchedProfile(currentProfile)
        setShowMatchModal(true)
      }
      setDeckIndex((index) => index + 1)
      setSwipeState('idle')
    }, 220)
  }

  const openChat = () => setScreen('chat')

  const handleOpenChatFromMatch = () => {
    setShowMatchModal(false)
    openChat()
  }

  const handleSendMessage = (text) => {
    if (!text.trim()) return
    setMessages((existing) => [...existing, { id: Date.now(), fromMe: true, text }])
  }

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {screen === 'landing' ? (
        <Landing onGetStarted={goToOnboarding} onLogin={goToOnboarding} />
      ) : null}

      {screen === 'onboarding' ? (
        <Onboarding
          step={onboardingStep}
          values={onboarding}
          onChange={setOnboarding}
          onNext={handleOnboardingNext}
        />
      ) : null}

      {screen === 'home' ? (
        <Home
          profile={currentProfile}
          swipeState={swipeState}
          onSkip={() => handleSwipe('left')}
          onLike={() => handleSwipe('right')}
          onOpenChat={openChat}
        />
      ) : null}

      {screen === 'chat' ? (
        <Chat
          matches={matches}
          selectedMatch={selectedMatch}
          messages={messages}
          onSelectMatch={setSelectedMatch}
          onBackHome={() => setScreen('home')}
          onSendMessage={handleSendMessage}
        />
      ) : null}

      <MatchModal
        open={showMatchModal}
        profile={matchedProfile}
        onKeepBrowsing={() => setShowMatchModal(false)}
        onSayHello={handleOpenChatFromMatch}
      />
    </main>
  )
}

export default App
