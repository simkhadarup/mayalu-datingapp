import { ChevronRight } from 'lucide-react'
import { Chip } from '../components/ui/Chip'
import { PrimaryButton } from '../components/ui/PrimaryButton'

export function OnboardingScreen({
  step,
  totalSteps,
  question,
  selected,
  onSelect,
  onNext,
}) {
  return (
    <div className="grid min-h-[620px] gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-[36px] border border-white/65 bg-white/78 p-6 shadow-[0_30px_80px_rgba(77,44,47,0.08)] backdrop-blur-xl sm:p-8">
        <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.22em] text-[#A37A7E]">
          <span>Onboarding</span>
          <span>
            {step + 1}/{totalSteps}
          </span>
        </div>

        <div className="mt-4 h-2 rounded-full bg-[#F2E4DE]">
          <div
            className="h-full rounded-full bg-[linear-gradient(90deg,#E85D75_0%,#F1A28B_100%)] transition-all duration-500"
            style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
          />
        </div>

        <div className="mt-10">
          <p className="text-sm uppercase tracking-[0.24em] text-[#B17B81]">{question.eyebrow}</p>
          <h1 className="mt-3 max-w-[15ch] font-display text-[34px] leading-tight text-[#2B2225] sm:text-[42px]">
            {question.title}
          </h1>
          <p className="mt-4 max-w-[36rem] text-[15px] leading-7 text-[#736166]">{question.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {question.options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => onSelect(option)}
              className={`rounded-[26px] border px-5 py-5 text-left transition ${
                selected === option
                  ? 'border-[#E85D75] bg-[#FFF3F4] shadow-[0_18px_36px_rgba(232,93,117,0.12)]'
                  : 'border-[#EADDD7] bg-white hover:border-[#E1B3BA] hover:bg-[#FFF9F8]'
              }`}
            >
              <Chip active={selected === option} className="mb-4">
                {selected === option ? 'Selected' : 'Choice'}
              </Chip>
              <p className="text-base font-semibold text-[#3A2D32]">{option}</p>
              <p className="mt-2 text-sm leading-6 text-[#756267]">
                This helps MAYALU present your profile with the right emotional tone.
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="flex flex-col rounded-[36px] border border-white/65 bg-[linear-gradient(180deg,rgba(255,249,246,0.9),rgba(255,255,255,0.8))] p-6 shadow-[0_30px_80px_rgba(77,44,47,0.08)] sm:p-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[#A87C80]">Profile preview mood</p>
        <h2 className="mt-3 font-display text-3xl text-[#2D2125]">Your first impression should feel human.</h2>
        <p className="mt-4 text-sm leading-7 text-[#746267]">
          MAYALU uses these answers to shape the energy of your profile so people understand your vibe before they judge your photos.
        </p>

        <div className="mt-8 rounded-[32px] bg-[linear-gradient(160deg,#F4BBB6,#F8E6DE_58%,#FFF9F4)] p-6 shadow-[0_20px_40px_rgba(117,74,74,0.12)]">
          <p className="text-xs uppercase tracking-[0.22em] text-[#9D7377]">Preview card</p>
          <h3 className="mt-4 font-display text-[32px] text-[#2D2125]">Sanisha, 25</h3>
          <p className="mt-3 text-sm leading-6 text-[#5F4D52]">
            Quietly confident, emotionally warm, and looking for something that feels easy to trust.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Chip active>{selected ?? question.options[0]}</Chip>
            <Chip>Thoughtful chats</Chip>
            <Chip>Kathmandu</Chip>
          </div>
        </div>

        <div className="mt-auto rounded-[28px] bg-white/76 p-5 ring-1 ring-white/70">
          <p className="text-sm font-semibold text-[#46363B]">Continue shaping your profile</p>
          <p className="mt-2 text-sm leading-6 text-[#7A676B]">
            Each step keeps the flow light while making the overall experience feel richer and more intentional.
          </p>
          <PrimaryButton className="mt-5 w-full" onClick={onNext}>
            {step === totalSteps - 1 ? 'Enter MAYALU' : 'Save and continue'}
            <ChevronRight size={16} className="ml-2" />
          </PrimaryButton>
        </div>
      </section>
    </div>
  )
}
