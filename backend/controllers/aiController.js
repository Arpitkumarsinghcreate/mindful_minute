/**
 * AI Controller
 * Handles AI-powered suggestions (OpenAI/Gemini integration)
 */

// Mock AI responses for development (replace with actual API calls)
const MEDITATION_SUGGESTIONS = {
  happy: {
    title: 'Gratitude Meditation',
    content: 'Channel your positive energy into a gratitude practice. Focus on the things that bring you joy and let that warmth spread through your body.',
    duration: 10,
    tips: ['Find a comfortable position', 'Think of 3 things you\'re grateful for', 'Breathe deeply and smile'],
  },
  calm: {
    title: 'Deep Awareness',
    content: 'Maintain your peaceful state with a deep awareness meditation. Notice the subtle sensations in your body and the rhythm of your breath.',
    duration: 15,
    tips: ['Keep your eyes softly closed', 'Scan your body from head to toe', 'Let thoughts pass like clouds'],
  },
  stressed: {
    title: 'Stress Release',
    content: 'Let go of tension with this calming practice. Focus on releasing stress with each exhale, imagining it leaving your body.',
    duration: 10,
    tips: ['Start with 3 deep breaths', 'Relax your shoulders', 'Unclench your jaw'],
  },
  anxious: {
    title: 'Grounding Practice',
    content: 'Ground yourself in the present moment. Use the 5-4-3-2-1 technique to anchor yourself when anxiety feels overwhelming.',
    duration: 8,
    tips: ['Name 5 things you can see', 'Focus on your feet on the ground', 'Breathe slowly and steadily'],
  },
  sad: {
    title: 'Self-Compassion',
    content: 'Be gentle with yourself during this time. This meditation focuses on self-compassion and accepting your emotions without judgment.',
    duration: 12,
    tips: ['Place a hand on your heart', 'Speak kindly to yourself', 'Allow tears if they come'],
  },
  default: {
    title: 'Mindful Breathing',
    content: 'A simple yet powerful practice of focusing on your breath. Let each inhale bring calm, and each exhale release tension.',
    duration: 10,
    tips: ['Breathe naturally', 'Count your breaths if it helps', 'Return gently when distracted'],
  },
};

const AFFIRMATIONS = {
  happy: 'I am grateful for this moment of joy. I deserve happiness and I embrace it fully.',
  calm: 'I am at peace with myself and the world around me. Tranquility flows through me.',
  stressed: 'I release what I cannot control. I am capable of handling whatever comes my way.',
  anxious: 'I am safe in this moment. My anxiety does not define me. I choose peace.',
  sad: 'It\'s okay to feel this way. I honor my emotions and know that brighter days are ahead.',
  tired: 'I give myself permission to rest. My worth is not measured by my productivity.',
  grateful: 'My heart overflows with gratitude. I see abundance in every aspect of my life.',
  default: 'I am worthy of love, peace, and happiness. Each breath brings me closer to my best self.',
};

/**
 * @desc    Get meditation suggestion
 * @route   POST /api/ai/meditation-suggestion
 * @access  Private
 */
const getMeditationSuggestion = async (req, res, next) => {
  try {
    const { mood } = req.body;
    const suggestion = MEDITATION_SUGGESTIONS[mood] || MEDITATION_SUGGESTIONS.default;
    
    res.json(suggestion);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get affirmation
 * @route   POST /api/ai/affirmation
 * @access  Private
 */
const getAffirmation = async (req, res, next) => {
  try {
    const { mood } = req.body;
    const affirmation = AFFIRMATIONS[mood] || AFFIRMATIONS.default;
    
    res.json({
      content: affirmation,
      mood,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get stress relief suggestion
 * @route   POST /api/ai/stress-relief
 * @access  Private
 */
const getStressRelief = async (req, res, next) => {
  try {
    const { stressLevel } = req.body;
    
    let suggestion;
    if (stressLevel >= 8) {
      suggestion = {
        title: 'Immediate Calm',
        content: 'Your stress level is high. Take a moment for the 4-7-8 breathing technique: inhale for 4, hold for 7, exhale for 8.',
        tips: ['Step away from what\'s causing stress', 'Splash cold water on your face', 'Call a supportive friend'],
      };
    } else if (stressLevel >= 5) {
      suggestion = {
        title: 'Stress Management',
        content: 'Moderate stress detected. Try a short walking meditation or progressive muscle relaxation.',
        tips: ['Take a 5-minute break', 'Stretch your body', 'Listen to calming music'],
      };
    } else {
      suggestion = {
        title: 'Maintain Balance',
        content: 'Your stress is manageable. Keep up the good work with regular mindfulness practices.',
        tips: ['Continue your routine', 'Stay hydrated', 'Get enough sleep'],
      };
    }
    
    res.json(suggestion);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get journal prompt
 * @route   POST /api/ai/journal-prompt
 * @access  Private
 */
const getJournalPrompt = async (req, res, next) => {
  try {
    const prompts = [
      'What are three things you\'re grateful for today?',
      'What would you tell your younger self about this moment?',
      'Describe a challenge you overcame recently.',
      'What brings you peace when life feels chaotic?',
      'Write about a person who positively impacted your life.',
      'What does your ideal day look like?',
      'What emotion are you avoiding, and why?',
    ];
    
    const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
    
    res.json({ prompt: randomPrompt });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Analyze journal entry
 * @route   POST /api/ai/analyze-journal
 * @access  Private
 */
const analyzeJournal = async (req, res, next) => {
  try {
    // In production, use actual AI API for sentiment analysis
    res.json({
      sentiment: 'neutral',
      themes: ['reflection', 'growth'],
      suggestion: 'Your entry shows thoughtful self-reflection. Consider exploring these themes further in your next session.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMeditationSuggestion,
  getAffirmation,
  getStressRelief,
  getJournalPrompt,
  analyzeJournal,
};
