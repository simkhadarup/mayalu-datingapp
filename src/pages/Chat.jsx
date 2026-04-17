import { ArrowLeft } from 'lucide-react'
import { ChatBox } from '../components/ChatBox'

export function Chat({
  matches,
  selectedMatch,
  messages,
  onSelectMatch,
  onBackHome,
  onSendMessage,
}) {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 py-20">
      <div className="mb-6 flex items-center gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 rounded-xl bg-[#F2EFEE] px-4 py-2 text-sm font-semibold text-[var(--text)]"
        >
          <ArrowLeft size={16} />
          Back to Home
        </button>
      </div>

      <div className="grid h-[620px] gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="rounded-2xl bg-[var(--card)] p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-[var(--text)]">Matches</h2>
          <div className="mt-4 space-y-3">
            {matches.map((match) => (
              <button
                key={match.id}
                type="button"
                onClick={() => onSelectMatch(match)}
                className={`w-full rounded-xl px-3 py-3 text-left transition ${
                  selectedMatch.id === match.id
                    ? 'bg-[#FBEDEF] text-[var(--text)]'
                    : 'bg-[#F7F3F1] text-[var(--text)]'
                }`}
              >
                <p className="text-sm font-semibold">{match.name}</p>
                <p className="text-xs text-[var(--muted)]">{match.status}</p>
              </button>
            ))}
          </div>
        </aside>

        <ChatBox
          selectedMatch={selectedMatch}
          messages={messages}
          onSendMessage={onSendMessage}
        />
      </div>
    </div>
  )
}
