import { ArrowLeft, SendHorizonal, Sparkles } from 'lucide-react'

export function ChatScreen({ selectedMatch, messages, onBack }) {
  return (
    <div className="grid rounded-[34px] border border-white/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(250,243,238,0.95))] shadow-[0_30px_80px_rgba(77,44,47,0.08)] lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="hidden border-r border-[#EFE1DB] bg-white/65 p-5 lg:block">
        <p className="text-xs uppercase tracking-[0.22em] text-[#A57A7E]">Conversations</p>
        <h2 className="mt-2 font-display text-2xl text-[#2E2327]">Good matches deserve easy starts.</h2>
        <div className="mt-5 rounded-[28px] bg-[linear-gradient(135deg,rgba(232,93,117,0.12),rgba(247,198,184,0.14))] p-4">
          <p className="text-sm font-semibold text-[#3A2C31]">{selectedMatch.name}</p>
          <p className="mt-2 text-sm leading-6 text-[#6D5B61]">
            Shared pace, shared intent, and the kind of profile that feels calm to talk to.
          </p>
        </div>
      </aside>

      <section className="flex min-h-[680px] flex-col">
        <div className="flex items-center gap-3 px-5 pb-4 pt-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/82 text-[#6E585D] ring-1 ring-[#EEDFD9]"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-[18px] bg-[linear-gradient(135deg,#F5C1BF,#F8EEE7)]" />
            <div>
              <p className="text-sm font-semibold text-[#382C31]">{selectedMatch.name}</p>
              <p className="text-xs text-[#847074]">Online now · thoughtful opener ready</p>
            </div>
          </div>
        </div>

        <div className="px-5">
          <div className="rounded-[24px] bg-white/80 p-4 text-sm text-[#6D5B61] ring-1 ring-[#ECDDDA]">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#FCEEEF] px-3 py-1 text-xs font-semibold text-[#B2435D]">
              <Sparkles size={14} />
              Icebreaker
            </div>
            Ask about a place in Nepal they would revisit with the right person.
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[78%] rounded-[24px] px-4 py-3 text-sm leading-6 shadow-sm ${
                  message.sender === 'me'
                    ? 'rounded-br-[8px] bg-[linear-gradient(135deg,#E85D75,#C64666)] text-white'
                    : 'rounded-bl-[8px] bg-white text-[#4B3A3F] ring-1 ring-[#EBDCD7]'
                }`}
              >
                <p>{message.text}</p>
                <p className={`mt-1 text-[11px] ${message.sender === 'me' ? 'text-white/75' : 'text-[#8A7579]'}`}>
                  {message.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="px-5 pb-5">
          <div className="flex items-center gap-3 rounded-[28px] bg-white/86 px-4 py-3 ring-1 ring-[#EBDDD6]">
            <input
              readOnly
              value="This feels like a tea date conversation already."
              className="flex-1 bg-transparent text-sm text-[#4D3D42] outline-none"
            />
            <button className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,#E85D75,#C64666)] text-white shadow-[0_14px_24px_rgba(198,70,102,0.25)]">
              <SendHorizonal size={17} />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}


