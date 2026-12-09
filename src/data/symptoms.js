// AI Symptom Rules & Keyword Mappings for Specialty Recommendation

export const SYMPTOM_RULES = [
  {
    category: 'Skin-related',
    specialization: 'Dermatologist',
    keywords: ['skin', 'rash', 'rashes', 'itching', 'itch', 'acne', 'pimples', 'redness'],
    reason: 'Your symptoms appear to be related to skin conditions.'
  },
  {
    category: 'Heart-related',
    specialization: 'Cardiologist',
    keywords: ['heart', 'chest pain', 'chest', 'heartbeat', 'palpitation', 'palpitations'],
    reason: 'Your symptoms may require evaluation by a cardiovascular specialist.'
  },
  {
    category: 'Bone/joint-related',
    specialization: 'Orthopedic',
    keywords: ['bone', 'joint', 'knee', 'back pain', 'fracture', 'shoulder', 'muscle', 'leg pain'],
    reason: 'Your symptoms appear to involve bones, joints, or muscles.'
  },
  {
    category: 'General symptoms',
    specialization: 'General Physician',
    keywords: ['fever', 'cold', 'cough', 'headache', 'weakness', 'body pain', 'sore throat', 'chills', 'fatigue'],
    reason: 'A general physician can evaluate these common symptoms.'
  },
  {
    category: 'Eye-related',
    specialization: 'Ophthalmologist',
    keywords: ['eye', 'eyes', 'vision', 'blurred vision', 'eye pain', 'red eyes', 'sight'],
    reason: 'Your symptoms appear to be related to eye health.'
  },
  {
    category: 'Child-related',
    specialization: 'Pediatrician',
    keywords: ['child', 'baby', 'infant', 'pediatric', 'kid', 'toddler'],
    reason: 'These symptoms may require evaluation by a child specialist.'
  }
];

export const analyzeSymptomsText = (input) => {
  if (!input || !input.trim()) {
    return {
      specialization: 'General Physician',
      reason: 'Please enter your symptoms to receive a personalized specialty recommendation.'
    };
  }

  const text = input.toLowerCase();

  let maxMatches = 0;
  let bestMatch = null;

  for (const rule of SYMPTOM_RULES) {
    let matchCount = 0;
    for (const keyword of rule.keywords) {
      if (text.includes(keyword.toLowerCase())) {
        matchCount++;
      }
    }

    if (matchCount > maxMatches) {
      maxMatches = matchCount;
      bestMatch = rule;
    }
  }

  if (bestMatch && maxMatches > 0) {
    return {
      specialization: bestMatch.specialization,
      reason: bestMatch.reason
    };
  }

  return {
    specialization: 'General Physician',
    reason: 'We could not identify a specific specialty based on your description. A general physician can evaluate your symptoms.'
  };
};
