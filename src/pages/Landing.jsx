import { AuthPanel } from '../components/AuthPanel'
import { FeatureCard } from '../components/FeatureCard'
import { Hero } from '../components/Hero'
import { Navbar } from '../components/Navbar'

export function Landing({ onGetStarted, onLogin }) {
  return (
    <div>
      <Navbar onLogin={onLogin} />
      <div className="mx-auto w-full max-w-[1200px] px-6 py-20">
        <div className="grid gap-20 lg:grid-cols-[1fr_1fr_1fr]">
          <Hero onGetStarted={onGetStarted} />
          <FeatureCard />
          <AuthPanel onContinue={onGetStarted} />
        </div>
      </div>
    </div>
  )
}
