export const onboardingQuestions = [
  {
    id: 'identity',
    eyebrow: 'Step 1',
    title: 'How should MAYALU introduce you?',
    subtitle: 'Choose the tone that feels most like you.',
    options: ['Warm and serious', 'Playful and curious', 'Family-minded', 'City romantic'],
  },
  {
    id: 'intent',
    eyebrow: 'Step 2',
    title: 'What are you hoping to find?',
    subtitle: 'Lead with clarity so matches start with comfort.',
    options: ['Long-term love', 'Slow dating', 'Friendship first', 'See where it goes'],
  },
  {
    id: 'vibe',
    eyebrow: 'Step 3',
    title: 'Pick a vibe for your profile.',
    subtitle: 'These become your first emotional signals on the card.',
    options: ['Coffee and conversations', 'Travel and mountains', 'Music and late chats', 'Festivals and family'],
  },
]

export const profiles = [
  {
    id: 1,
    name: 'Aastha',
    age: 24,
    location: 'Kathmandu',
    intent: 'Long-term love',
    distance: '3 km away',
    bio: 'Architect who loves old courtyards, late evening tea, and long walks after rain.',
    badges: ['Warm and serious', 'Music and late chats', 'Festival person'],
    prompt: 'Ideal first date',
    answer: 'A rooftop cafe with city lights and nowhere to rush.',
    gradient: 'linear-gradient(135deg, #f8b8b3 0%, #f3d6cb 48%, #f7eee8 100%)',
    accent: '#fff4ef',
    willMatch: true,
  },
  {
    id: 2,
    name: 'Niruta',
    age: 26,
    location: 'Pokhara',
    intent: 'Slow dating',
    distance: '6 km away',
    bio: 'Product designer with a soft spot for lakeside mornings, momo nights, and good storytelling.',
    badges: ['City romantic', 'Coffee and conversations', 'Creative soul'],
    prompt: 'Sunday energy',
    answer: 'Sketchbook, headphones, and one very unplanned cafe stop.',
    gradient: 'linear-gradient(135deg, #ffd8c2 0%, #f9ebe3 48%, #fef8f4 100%)',
    accent: '#fff8f2',
    willMatch: false,
  },
  {
    id: 3,
    name: 'Sajina',
    age: 23,
    location: 'Lalitpur',
    intent: 'Friendship first',
    distance: '2 km away',
    bio: 'Reader, dancer, and quiet observer. I value softness, honesty, and people who are easy to be around.',
    badges: ['Family-minded', 'Travel and mountains', 'Gentle humor'],
    prompt: 'Small green flag',
    answer: 'When someone listens carefully and remembers tiny details.',
    gradient: 'linear-gradient(135deg, #f6c3ca 0%, #f8e2df 48%, #fff7f2 100%)',
    accent: '#fff5f6',
    willMatch: true,
  },
]

export const initialMatches = [
  {
    id: 101,
    name: 'Ritika',
    age: 25,
    status: 'Matched 2h ago',
    preview: 'You both like slow, thoughtful conversations.',
    online: true,
  },
]

export const initialMessages = [
  {
    id: 1,
    sender: 'them',
    text: 'Hi. Your profile feels very calm in a good way.',
    time: '8:12 PM',
  },
  {
    id: 2,
    sender: 'me',
    text: 'That might be the nicest opener I have seen today.',
    time: '8:14 PM',
  },
  {
    id: 3,
    sender: 'them',
    text: 'Then I should keep the standard high. Tea date or bookstore date?',
    time: '8:15 PM',
  },
]
