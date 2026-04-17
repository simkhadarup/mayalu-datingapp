import { AuthScreen } from '../../screens/AuthScreen'
import { OnboardingScreen } from '../../screens/OnboardingScreen'
import { LandingIntro } from './LandingIntro'

export function LandingStage({
  stage,
  setStage,
  stepIndex,
  onboardingSteps,
  currentQuestion,
  answers,
  handleSelect,
  handleNext,
}) {
  return (
    <div className="grid gap-8 xl:grid-cols-[1.05fr_minmax(0,1fr)] xl:items-center">
      <LandingIntro />
      <div>
        {stage === 'auth' ? <AuthScreen onContinue={() => setStage('onboarding')} /> : null}
        {stage === 'onboarding' ? (
          <OnboardingScreen
            step={stepIndex}
            totalSteps={onboardingSteps}
            question={currentQuestion}
            selected={answers[currentQuestion.id]}
            onSelect={handleSelect}
            onNext={handleNext}
          />
        ) : null}
      </div>
    </div>
  )
}
