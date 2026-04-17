import { Heart, ShieldCheck, Sparkles } from 'lucide-react'
import { PrimaryButton } from '../components/ui/PrimaryButton'

export function AuthScreen({ onContinue }) {
  return (
    <div className="grid min-h-[620px] gap-6 lg:grid-cols-[1.2fr_0.95fr]">
      <section className="relative overflow-hidden rounded-[36px] border border-white/65 bg-[linear-gradient(180deg,rgba(255,249,246,0.9),rgba(255,255,255,0.72))] px-6 py-8 shadow-[0_30px_80px_rgba(77,44,47,0.1)] sm:px-8 sm:py-10">
        <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,rgba(232,93,117,0.24),rgba(232,93,117,0))]" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/75 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#AA6C75] ring-1 ring-white/70">
            <Heart size={14} fill="currentColor" />
            MAYALU
          </div>

          <div className="mt-8">
            <p className="text-sm uppercase tracking-[0.28em] text-[#B27D7F]">For Nepali connections</p>
            <h1 className="mt-3 max-w-[10ch] font-display text-5xl leading-[0.95] text-[#2C2226] sm:text-6xl">
              Dating with
              <span className="block text-[#B93C5A]">warmth, not noise.</span>
            </h1>
            <p className="mt-5 max-w-[34rem] text-[15px] leading-7 text-[#6D5B61] sm:text-base">
              MAYALU is designed for people who want connection to feel romantic, respectful, and emotionally clear from the first click.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[24px] bg-white/75 p-4 ring-1 ring-white/70 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-[#FCE5DF] p-2.5 text-[#B45163]">
                  <Sparkles size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#3A2D32]">Intent-led profiles</p>
                  <p className="text-xs text-[#78666A]">See someone's energy before you decide.</p>
                </div>
              </div>
            </div>
            <div className="rounded-[24px] bg-white/75 p-4 ring-1 ring-white/70 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-[#E5F0EB] p-2.5 text-[#3F6B61]">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#3A2D32]">Calm and safe experience</p>
                  <p className="text-xs text-[#78666A]">Privacy and trust are visible, not hidden.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col rounded-[36px] border border-white/65 bg-white/78 p-6 shadow-[0_26px_80px_rgba(77,44,47,0.08)] backdrop-blur-xl sm:p-8">
        <div className="mt-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#AB7A7D]">Begin your story</p>
          <h2 className="mt-3 font-display text-3xl text-[#2D2125] sm:text-4xl">Create your MAYALU account</h2>
          <p className="mt-3 text-sm leading-7 text-[#726166]">
            Start with a simple sign-in flow and shape your dating vibe in a few thoughtful steps.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          <PrimaryButton className="w-full" onClick={onContinue}>
            Continue with phone
          </PrimaryButton>
          <PrimaryButton variant="soft" className="w-full">
            Continue with Google
          </PrimaryButton>
          <PrimaryButton variant="ghost" className="w-full">
            Continue with email
          </PrimaryButton>
        </div>

        <div className="mt-8 rounded-[28px] bg-[linear-gradient(135deg,rgba(232,93,117,0.08),rgba(247,198,184,0.14))] p-5">
          <p className="text-sm font-semibold text-[#402F35]">Why this web version feels better</p>
          <p className="mt-2 text-sm leading-6 text-[#756267]">
            Bigger cards, calmer reading space, clearer profiles, and a layout that feels natural on both laptop and mobile browsers.
          </p>
        </div>

        <p className="mt-auto pt-6 text-center text-xs leading-5 text-[#8D7A7D]">
          By continuing, you agree to a kinder way of meeting people.
        </p>
      </section>
    </div>
  )
}
