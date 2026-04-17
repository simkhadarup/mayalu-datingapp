import { FeaturePanel } from '../../components/layout/FeaturePanel'

export function LandingIntro() {
  return (
    <section className="hidden xl:block">
      <p className="text-sm uppercase tracking-[0.32em] text-[#B07A7E]">MAYALU</p>
      <h1 className="mt-4 max-w-[11ch] font-display text-[72px] leading-[0.92] text-[#2A2024]">
        A dating site that feels intimate, modern, and alive.
      </h1>
      <p className="mt-6 max-w-[34rem] text-lg leading-8 text-[#6B5A5E]">
        Built for browser-first use, MAYALU feels spacious on desktop and deeply comfortable on mobile. The focus is less on endless swiping and more on emotional clarity.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <FeaturePanel
          eyebrow="Differentiation"
          title="Intent before impulse"
          body="Profiles show tone and relationship energy up front, so attraction starts with context."
        />
        <FeaturePanel
          eyebrow="Visual language"
          title="Romantic, calm, premium"
          body="Rose, clay, sand, and evergreen keep the product soft and modern without feeling generic."
          tone="sand"
        />
      </div>
    </section>
  )
}
