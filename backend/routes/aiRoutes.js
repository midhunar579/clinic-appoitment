const express = require('express');
const router = express.Router();

const SYMPTOM_RULES = [
  {
    category: 'Skin',
    specialization: 'Dermatologist',
    keywords: ['skin', 'rash', 'rashes', 'itch', 'itching', 'acne', 'pimple', 'redness'],
    reason: 'Your symptoms appear to be related to skin conditions.'
  },
  {
    category: 'Heart',
    specialization: 'Cardiologist',
    keywords: ['heart', 'chest pain', 'chest', 'heartbeat', 'palpitation', 'palpitations'],
    reason: 'Your symptoms may require evaluation by a cardiovascular specialist.'
  },
  {
    category: 'Bone',
    specialization: 'Orthopedic Doctor',
    keywords: ['bone', 'joint', 'knee', 'back pain', 'fracture', 'shoulder', 'muscle'],
    reason: 'Your symptoms appear to involve bones, joints, or muscles.'
  },
  {
    category: 'General',
    specialization: 'General Physician',
    keywords: ['fever', 'cold', 'cough', 'headache', 'weakness', 'body pain', 'sore throat'],
    reason: 'A general physician can evaluate these common symptoms.'
  },
  {
    category: 'Eye',
    specialization: 'Ophthalmologist',
    keywords: ['eye', 'eyes', 'vision', 'blurred vision', 'eye pain'],
    reason: 'Your symptoms appear to be related to eye health.'
  },
  {
    category: 'Child',
    specialization: 'Pediatrician',
    keywords: ['child', 'baby', 'infant', 'pediatric', 'kid'],
    reason: 'These symptoms may require evaluation by a child specialist.'
  }
];

// @desc    Analyze symptom text and recommend specialist
// @route   POST /api/ai/symptom-check
// @access  Public
router.post('/symptom-check', (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms || !symptoms.trim()) {
      return res.json({
        recommendedSpecialist: 'General Physician',
        reason: 'Please enter your symptoms to receive a recommendation.',
        disclaimer: 'This AI assistant provides general guidance only and is not a medical diagnosis.'
      });
    }

    const text = symptoms.toLowerCase();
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
      return res.json({
        recommendedSpecialist: bestMatch.specialization,
        reason: bestMatch.reason,
        disclaimer: 'This AI assistant provides general guidance only and is not a medical diagnosis.'
      });
    }

    return res.json({
      recommendedSpecialist: 'General Physician',
      reason: 'We could not identify a specific specialty. A general physician can evaluate your symptoms.',
      disclaimer: 'This AI assistant provides general guidance only and is not a medical diagnosis.'
    });
  } catch (error) {
    console.error('AI Route Error:', error);
    return res.status(500).json({ message: 'Error analyzing symptoms' });
  }
});

module.exports = router;
