import { Bell, Heart, Search, ShieldCheck } from 'lucide-react'

export function SiteHeader({ stage, activeTab }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/55 bg-[rgba(248,243,238,0.76)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#E85D75,#B93C5A)] text-white shadow-[0_14px_28px_rgba(185,60,90,0.28)]">
            <Heart size={18} fill="currentColor" />
          </div>
          <div>
            <p className="font-display text-lg font-bold text-[#2D2125]">MAYALU</p>
            <p className="text-xs uppercase tracking-[0.22em] text-[#9D767B]">
              {stage === 'app' ? `${activeTab} view` : 'Nepali dating web'}
            </p>
          </div>
        </div>

        {stage !== 'app' ? (
          <div className="hidden items-center gap-3 md:flex">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm text-[#6C5A60] ring-1 ring-[#EBDCD6]">
              <Search size={16} />
              Thoughtful, modern connections
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EDF5F1] px-4 py-2 text-sm text-[#3F6B61]">
              <ShieldCheck size={15} />
              Safer by design
            </div>
          </div>
        ) : (
          <div className="hidden md:flex">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm text-[#6C5A60] ring-1 ring-[#EBDCD6]">
              <ShieldCheck size={15} />
              Intent-led matching
            </div>
          </div>
        )}

        <button className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/82 text-[#6D565D] ring-1 ring-[#E9D9D3]">
          <Bell size={18} />
        </button>
      </div>
    </header>
  )
}
