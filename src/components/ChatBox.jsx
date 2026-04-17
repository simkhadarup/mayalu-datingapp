import { useState } from 'react'

export function ChatBox({ selectedMatch, messages, onSendMessage }) {
  const [draft, setDraft] = useState('')

  const submit = () => {
    onSendMessage(draft)
    setDraft('')
  }

  return (
    <div className="flex h-full flex-col rounded-2xl bg-[var(--card)] p-6 shadow-sm">
      <div className="border-b border-[var(--border)] pb-4">
        <h2 className="text-lg font-semibold text-[var(--text)]">{selectedMatch.name}</h2>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto py-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.fromMe ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[70%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                message.fromMe
                  ? 'bg-[var(--primary)] text-white'
                  : 'bg-[#F4F1F0] text-[var(--text)]'
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3 border-t border-[var(--border)] pt-4">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Write a message..."
          className="flex-1 rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--text)] outline-none"
        />
        <button
          type="button"
          onClick={submit}
          className="rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-white"
        >
          Send
        </button>
      </div>
    </div>
  )
}
