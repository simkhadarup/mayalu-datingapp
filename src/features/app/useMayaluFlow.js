import { useState } from 'react'
import { initialMatches, initialMessages, onboardingQuestions, profiles } from '../../data/mockData'

export function useMayaluFlow() {
  const [stage, setStage] = useState('auth')
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [profileIndex, setProfileIndex] = useState(0)
  const [matches, setMatches] = useState(initialMatches)
  const [messages] = useState(initialMessages)
  const [activeTab, setActiveTab] = useState('discover')
  const [selectedMatch, setSelectedMatch] = useState(initialMatches[0])
  const [matchOverlay, setMatchOverlay] = useState(null)

  const currentQuestion = onboardingQuestions[stepIndex]
  const currentProfile = profiles[profileIndex % profiles.length]

  const handleSelect = (option) => {
    setAnswers((current) => ({ ...current, [currentQuestion.id]: option }))
  }

  const handleNext = () => {
    const fallback = currentQuestion.options[0]
    const nextAnswers = {
      ...answers,
      [currentQuestion.id]: answers[currentQuestion.id] ?? fallback,
    }

    setAnswers(nextAnswers)

    if (stepIndex === onboardingQuestions.length - 1) {
      setStage('app')
      return
    }

    setStepIndex((current) => current + 1)
  }

  const handleLike = () => {
    if (currentProfile.willMatch) {
      const newMatch = {
        id: currentProfile.id,
        name: currentProfile.name,
        age: currentProfile.age,
        status: 'Matched just now',
        preview: `You both chose ${answers.intent ?? 'Long-term love'}.`,
        online: true,
      }

      setMatches((current) => [newMatch, ...current.filter((item) => item.id !== newMatch.id)])
      setSelectedMatch(newMatch)
      setMatchOverlay(currentProfile)
    }

    setProfileIndex((current) => current + 1)
  }

  const handlePass = () => {
    setProfileIndex((current) => current + 1)
  }

  const openChat = (match) => {
    setSelectedMatch(match)
    setActiveTab('chat')
  }

  const closeMatchOverlay = () => setMatchOverlay(null)

  const jumpToChatFromMatch = () => {
    setMatchOverlay(null)
    setActiveTab('chat')
  }

  return {
    stage,
    setStage,
    stepIndex,
    answers,
    currentQuestion,
    currentProfile,
    matches,
    messages,
    activeTab,
    setActiveTab,
    selectedMatch,
    matchOverlay,
    handleSelect,
    handleNext,
    handleLike,
    handlePass,
    openChat,
    closeMatchOverlay,
    jumpToChatFromMatch,
    profileTone: answers.identity ?? 'Warm and serious',
    profileIntent: answers.intent ?? 'Long-term love',
    profileVibe: answers.vibe ?? 'Coffee and conversations',
    onboardingSteps: onboardingQuestions.length,
  }
}
