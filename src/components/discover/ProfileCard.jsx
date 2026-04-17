import { MapPin, Sparkles } from 'lucide-react'
import { Chip } from '../ui/Chip'

export function ProfileCard({ profile }) {
  return (
    <article
      className="relative overflow-hidden rounded-[30px] p-5 text-left shadow-[0_30px_60px_rgba(116,74,74,0.16)]"
      style={{ backgroundImage: profile.gradient }}
    >
      <div className="relative h-[450px] overflow-hidden rounded-[26px] bg-white/45">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.6),rgba(255,255,255,0))]" />
        <div className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(0,0,0,0.1),rgba(0,0,0,0))]" />
        <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/74 px-3 py-1.5 text-xs font-medium text-[#6A4953] backdrop-blur-md">
          <Sparkles size={14} />
          Intent-led match
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,rgba(30,19,20,0),rgba(30,19,20,0.88))] px-5 pb-5 pt-16 text-white">
          <div className="mb-2 flex items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-[32px] leading-none">
                {profile.name}, {profile.age}
              </h2>
              <p className="mt-2 flex items-center gap-1 text-sm text-white/80">
                <MapPin size={14} />
                {profile.location} • {profile.distance}
              </p>
            </div>
            <Chip className="bg-white/18 text-white ring-white/20">{profile.intent}</Chip>
          </div>
          <p className="max-w-[90%] text-sm leading-6 text-white/85">{profile.bio}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {profile.badges.map((badge) => (
          <Chip key={badge}>{badge}</Chip>
        ))}
      </div>

      <div className="mt-4 rounded-[24px] p-4" style={{ backgroundColor: profile.accent }}>
        <p className="text-xs uppercase tracking-[0.24em] text-[#A0797D]">{profile.prompt}</p>
        <p className="mt-2 text-sm leading-6 text-[#523D42]">{profile.answer}</p>
      </div>
    </article>
  )
}
