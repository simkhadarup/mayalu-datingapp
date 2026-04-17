import { Compass, Heart, MessageCircle, UserRound } from 'lucide-react'

const tabs = [
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'matches', label: 'Matches', icon: Heart },
  { id: 'chat', label: 'Chat', icon: MessageCircle },
  { id: 'profile', label: 'Profile', icon: UserRound },
]

export function AppNavigation({ activeTab, onTabChange }) {
  return (
    <nav className="grid grid-cols-4 rounded-[28px] bg-white/82 p-2 ring-1 ring-[#EFE1DB] backdrop-blur-md">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onTabChange(id)}
          className={`flex flex-col items-center gap-1 rounded-[20px] px-2 py-2 text-[11px] font-medium transition ${
            activeTab === id ? 'bg-[#FCEDEE] text-[#B93C5A]' : 'text-[#7D676B]'
          }`}
        >
          <Icon size={18} />
          {label}
        </button>
      ))}
    </nav>
  )
}
