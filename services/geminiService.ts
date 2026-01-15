import { GoogleGenAI } from "@google/genai";
import { QuizQuestion } from "../types";

const getAiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

const TIP_TOPICS = [
  "Ayurvedic dinacharya (daily routine)",
  "benefits of indian spices like turmeric, cumin, or ginger",
  "yoga asanas for desk workers",
  "hydration with indian drinks like buttermilk or coconut water",
  "stress management through pranayama",
  "sleep hygiene in the indian context",
  "seasonal eating (ritucharya)",
  "mindful eating habits",
  "benefits of walking 10,000 steps",
  "protein sources for indian vegetarians",
  "eye health exercises",
  "posture correction",
  "immune boosting home remedies (kadha etc.)",
  "benefits of meditation",
  "sugar reduction strategies in indian sweets"
];

const QUIZ_TOPICS = [
  "Indian Superfoods (Amla, Moringa, etc.)",
  "Yoga History & Philosophy",
  "Ayurveda Basics (Vata, Pitta, Kapha)",
  "Macronutrients (Carbs, Proteins, Fats) in Indian Diet",
  "Micronutrients (Vitamins, Minerals)",
  "Common Indian Medicinal Plants (Tulsi, Neem, etc.)",
  "Heart Health Statistics in India",
  "Diabetes Management through Diet",
  "Mental Health Awareness",
  "Traditional Indian Games & Fitness",
  "Hydration Facts",
  "Sleep Science"
];

// --- FALLBACK CONTENT (For Offline/Quota Limits) ---

const FALLBACK_TIPS = [
  "Start your day with a glass of warm water and lemon to boost metabolism and aid digestion.",
  "Practice 'Pranayama' (deep breathing) for 5 minutes daily to reduce stress and improve lung capacity.",
  "Include turmeric in your daily diet. Its active compound, Curcumin, has powerful anti-inflammatory benefits.",
  "Try to walk for at least 10 minutes after every meal (Shatapavali) to control blood sugar levels.",
  "Replace refined sugar with jaggery or honey in moderation for a healthier, mineral-rich alternative.",
  "A handful of soaked almonds in the morning provides essential healthy fats and protein for brain health.",
  "Ensure you get 7-8 hours of quality sleep. It helps recharge your body and strengthens immunity.",
  "Practice the 20-20-20 rule: Every 20 mins of screen time, look at something 20 feet away for 20 seconds.",
  "Drinking buttermilk (chaas) with roasted cumin in the afternoon aids digestion and cools the body naturally.",
  "Yoga Nidra (yogic sleep) helps in deep relaxation and reducing anxiety more effectively than a nap."
];

const FALLBACK_QUIZZES: QuizQuestion[] = [
    {
      question: "Which of these is a rich source of protein for vegetarians?",
      options: ["Potato", "Green Moong Dal", "Cucumber", "White Rice"],
      correctAnswer: 1,
      explanation: "Green Moong Dal is an excellent source of plant-based protein and fiber, essential for muscle repair."
    },
    {
      question: "What is the primary benefit of 'Tulsi' (Holy Basil) leaves?",
      options: ["Increases weight", "Boosts Immunity", "Causes sleepiness", "Dehydrates body"],
      correctAnswer: 1,
      explanation: "Tulsi is known as the 'Queen of Herbs' in India and is scientifically proven to boost immunity and fight infections."
    },
    {
      question: "Which yoga asana is known as the 'King of Asanas'?",
      options: ["Savasana (Corpse Pose)", "Tadasana (Mountain Pose)", "Sirsasana (Headstand)", "Balasana (Child's Pose)"],
      correctAnswer: 2,
      explanation: "Sirsasana (Headstand) improves blood flow to the brain and pituitary gland, traditionally earned the title 'King of Asanas'."
    },
    {
        question: "Ayurveda recommends eating the heaviest meal of the day at what time?",
        options: ["Breakfast", "Lunch (Noon)", "Dinner", "Midnight"],
        correctAnswer: 1,
        explanation: "In Ayurveda, digestive fire (Agni) is strongest at noon (aligned with the sun), making lunch the best time for a heavy meal."
    },
    {
        question: "Which vitamin is synthesized by the body when exposed to sunlight?",
        options: ["Vitamin C", "Vitamin A", "Vitamin D", "Vitamin B12"],
        correctAnswer: 2,
        explanation: "Sunlight triggers the skin to produce Vitamin D, which is crucial for bone health, mood regulation, and immunity."
    },
    {
        question: "Which Indian spice is known to help control blood sugar levels?",
        options: ["Cardamom", "Fenugreek (Methi)", "Saffron", "Tamarind"],
        correctAnswer: 1,
        explanation: "Fenugreek (Methi) seeds contain soluble fiber that helps lower blood sugar by slowing down digestion and absorption of carbohydrates."
    }
];

// --- CACHING LOGIC ---
const CACHE_KEYS = {
  TIP: 'fit_bharat_cached_tip',
  QUIZ: 'fit_bharat_cached_quiz'
};

const CACHE_DURATION = 1000 * 60 * 60; // 1 hour cache validity

const getFromCache = (key: string) => {
  try {
    const cached = localStorage.getItem(key);
    if (!cached) return null;
    const { value, timestamp } = JSON.parse(cached);
    if (Date.now() - timestamp < CACHE_DURATION) {
      return value;
    }
    return null;
  } catch {
    return null;
  }
};

const setCache = (key: string, value: any) => {
  try {
    localStorage.setItem(key, JSON.stringify({ value, timestamp: Date.now() }));
  } catch {
    // Ignore errors
  }
};

// --- HELPER TO GET RANDOM FALLBACK ---
const getRandomFallback = <T>(array: T[]): T => {
    return array[Math.floor(Math.random() * array.length)];
};

export const generateHealthTip = async (forceRefresh: boolean = false): Promise<string> => {
  // 1. Try Cache
  if (!forceRefresh) {
    const cachedTip = getFromCache(CACHE_KEYS.TIP);
    if (cachedTip) return cachedTip;
  }

  // 2. Try API
  try {
    const ai = getAiClient();
    const randomTopic = TIP_TOPICS[Math.floor(Math.random() * TIP_TOPICS.length)];
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a short, actionable, and culturally relevant health tip for an Indian user (Fit Bharat context). 
      Topic: ${randomTopic}.
      Keep it under 50 words. Focus on practical advice blending modern science with Indian tradition.`,
    });
    
    const text = response.text;
    if (text) {
        setCache(CACHE_KEYS.TIP, text);
        return text;
    }
    throw new Error("Empty response");
  } catch (error) {
    console.warn("Gemini API Error (Tip): Using fallback content.", error);
    // If API fails, return fallback but DON'T cache it permanently so we retry later, 
    // OR cache it for a shorter duration if needed. For now, just return it.
    return getRandomFallback(FALLBACK_TIPS);
  }
};

export const generateHealthQuiz = async (forceRefresh: boolean = false): Promise<QuizQuestion> => {
  // 1. Try Cache
  if (!forceRefresh) {
    const cachedQuiz = getFromCache(CACHE_KEYS.QUIZ);
    if (cachedQuiz) return cachedQuiz;
  }

  // 2. Try API
  try {
    const ai = getAiClient();
    const randomTopic = QUIZ_TOPICS[Math.floor(Math.random() * QUIZ_TOPICS.length)];

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a multiple-choice health quiz question for an Indian user. 
      Topic: ${randomTopic}.
      Format: JSON object with keys: question (string), options (array of 4 strings), correctAnswer (index number 0-3), explanation (string).
      Example: {"question": "Which spice is known for anti-inflammatory properties?", "options": ["Salt", "Turmeric", "Sugar", "Cumin"], "correctAnswer": 1, "explanation": "Turmeric contains curcumin..."}`,
      config: { responseMimeType: "application/json" }
    });
    
    const text = response.text;
    if (!text) throw new Error("No response");
    
    const quiz = JSON.parse(text) as QuizQuestion;
    setCache(CACHE_KEYS.QUIZ, quiz);
    return quiz;

  } catch (error) {
    console.warn("Gemini API Error (Quiz): Using fallback content.", error);
    return getRandomFallback(FALLBACK_QUIZZES);
  }
};

export const analyzeHealthData = async (metrics: string): Promise<string> => {
  // Analysis is specific to current data, so we don't cache it for long, 
  // but we fallback gracefully.
  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze these mock health metrics briefly and give a friendly recommendation in 2 sentences: ${metrics}`,
    });
    return response.text || "Your metrics look steady. Keep maintaining a balanced diet.";
  } catch (error) {
    console.warn("Gemini API Error (Analysis): Using fallback content.");
    return "Great job tracking your vitals! Consistency is key. If you notice any unusual trends, please consult a doctor.";
  }
};