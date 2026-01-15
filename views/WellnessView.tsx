import React, { useState, useEffect, useRef } from 'react';
import { generateHealthQuiz } from '../services/geminiService';
import { QuizQuestion } from '../types';
import { BrainCircuit, Trophy, Wind, Gamepad2, Grid3X3, X, BookOpen, Share2, Bookmark, Leaf, Sun, Coffee, HeartPulse, Sparkles, Play, Square, RotateCcw, Award } from 'lucide-react';

interface WellnessViewProps {
    onEarnReward: (points: number, badge?: string) => void;
}

// --- SUB-COMPONENTS FOR GAMES ---

const PranayamaGame: React.FC<{ onReward: (pts: number, badge?: string) => void }> = ({ onReward }) => {
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Ready'>('Ready');
  const [isActive, setIsActive] = useState(false);
  const [scale, setScale] = useState(1);
  const [duration, setDuration] = useState(0);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    let timers: number[] = [];

    if (isActive) {
      startTimeRef.current = Date.now();
      const runCycle = () => {
        // Inhale (4s)
        setPhase('Inhale');
        setScale(1.5);
        setDuration(4000);

        timers.push(window.setTimeout(() => {
          // Hold (7s)
          setPhase('Hold');
          setScale(1.55); // Slight pulse
          setDuration(7000);
        }, 4000));

        timers.push(window.setTimeout(() => {
          // Exhale (8s)
          setPhase('Exhale');
          setScale(1);
          setDuration(8000);
        }, 11000)); // 4000 + 7000
      };

      runCycle();
      const interval = window.setInterval(runCycle, 19000); // 4 + 7 + 8 = 19s

      return () => {
        window.clearInterval(interval);
        timers.forEach(t => window.clearTimeout(t));
      };
    } else {
      setPhase('Ready');
      setScale(1);
      setDuration(1000);
    }
  }, [isActive]);

  const handleToggle = () => {
      if (isActive) {
          // Stopping
          const elapsed = Date.now() - startTimeRef.current;
          if (elapsed > 15000) { // Minimum 15 seconds to earn reward
              onReward(50, "Breath of Life");
              alert("You earned 50 points for your mindfulness session!");
          }
          setIsActive(false);
      } else {
          // Starting
          setIsActive(true);
      }
  };

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-100 rounded-2xl p-6 text-center border border-cyan-100 relative overflow-hidden shadow-sm">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
            <div className="absolute top-[-50px] left-[-50px] w-32 h-32 bg-cyan-300 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-50px] right-[-50px] w-40 h-40 bg-blue-300 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10">
            <h4 className="font-bold text-cyan-900 mb-6 flex items-center justify-center gap-2">
                <Wind size={20} className="animate-pulse" /> 
                <span className="tracking-wide">Pranayama Pacer</span>
                <span className="text-[10px] bg-white/50 px-2 py-0.5 rounded-full text-cyan-700 font-medium">4-7-8</span>
            </h4>
            
            <div className="relative h-48 flex items-center justify-center mb-6">
                {/* Outer Glow Rings */}
                <div 
                    className="absolute rounded-full border border-cyan-200/50 bg-cyan-100/30 transition-all ease-in-out"
                    style={{ 
                        width: '180px', 
                        height: '180px', 
                        transform: `scale(${scale * 1.2})`,
                        transitionDuration: `${duration}ms`
                    }}
                />
                <div 
                    className="absolute rounded-full border border-cyan-300/50 bg-cyan-200/30 transition-all ease-in-out"
                    style={{ 
                        width: '150px', 
                        height: '150px', 
                        transform: `scale(${scale * 1.1})`,
                        transitionDuration: `${duration}ms`
                    }}
                />

                {/* Main Breathing Circle */}
                <div 
                    className={`relative w-32 h-32 rounded-full shadow-lg shadow-cyan-200/50 flex items-center justify-center transition-all ease-in-out z-10 ${
                        phase === 'Hold' ? 'bg-cyan-500' : phase === 'Exhale' ? 'bg-cyan-600' : 'bg-cyan-400'
                    }`}
                    style={{ 
                        transform: `scale(${scale})`,
                        transitionDuration: `${duration}ms`
                    }}
                >
                    <div className="text-white font-bold text-lg tracking-widest uppercase drop-shadow-md transition-none">
                        {phase}
                    </div>
                </div>
            </div>

            {/* Added relative and z-20 to ensure button stays on top of expanding rings */}
            <div className="flex justify-center relative z-20">
                <button 
                    onClick={handleToggle}
                    className={`px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-md flex items-center gap-2 active:scale-95 ${
                        isActive 
                        ? 'bg-white text-red-500 hover:bg-red-50' 
                        : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:shadow-lg'
                    }`}
                >
                    {isActive ? <><Square size={16} fill="currentColor" /> Stop Session</> : <><Play size={16} fill="currentColor" /> Start Breathing</>}
                </button>
            </div>
            
            {!isActive && (
                <p className="text-xs text-cyan-600 mt-4 opacity-80">
                    Technique: Inhale (4s) • Hold (7s) • Exhale (8s)
                </p>
            )}
        </div>
    </div>
  );
};

const MemoryGame: React.FC<{ onReward: (pts: number, badge?: string) => void }> = ({ onReward }) => {
    const emojis = ['🥥', '🧘', '🍵', '🥗', '🥥', '🧘', '🍵', '🥗'];
    const [cards, setCards] = useState<{id: number, content: string, isFlipped: boolean, isMatched: boolean}[]>([]);
    const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
    const [score, setScore] = useState(0);
    const [moves, setMoves] = useState(0);
    const [gameWon, setGameWon] = useState(false);
    const rewardGivenRef = useRef(false);

    const initializeGame = () => {
        const shuffled = [...emojis]
            .sort(() => Math.random() - 0.5)
            .map((emoji, index) => ({ id: index, content: emoji, isFlipped: false, isMatched: false }));
        setCards(shuffled);
        setFlippedIndices([]);
        setScore(0);
        setMoves(0);
        setGameWon(false);
        rewardGivenRef.current = false;
    };

    useEffect(() => {
        initializeGame();
    }, []);

    useEffect(() => {
        if (gameWon && !rewardGivenRef.current) {
            onReward(100, "Sharp Mind");
            rewardGivenRef.current = true;
        }
    }, [gameWon, onReward]);

    const handleCardClick = (index: number) => {
        if (flippedIndices.length === 2 || cards[index].isFlipped || cards[index].isMatched) return;

        const newCards = [...cards];
        newCards[index].isFlipped = true;
        setCards(newCards);

        const newFlipped = [...flippedIndices, index];
        setFlippedIndices(newFlipped);

        if (newFlipped.length === 2) {
            setMoves(m => m + 1);
            if (newCards[newFlipped[0]].content === newCards[newFlipped[1]].content) {
                newCards[newFlipped[0]].isMatched = true;
                newCards[newFlipped[1]].isMatched = true;
                setCards(newCards);
                setFlippedIndices([]);
                setScore(s => {
                    const newScore = s + 1;
                    if (newScore === 4) setTimeout(() => setGameWon(true), 500);
                    return newScore;
                });
            } else {
                setTimeout(() => {
                    const resetCards = [...cards];
                    resetCards[newFlipped[0]].isFlipped = false;
                    resetCards[newFlipped[1]].isFlipped = false;
                    setCards(resetCards);
                    setFlippedIndices([]);
                }, 1000);
            }
        }
    };

    return (
        <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-6 border border-green-100 relative overflow-hidden shadow-sm">
            {/* Victory Overlay */}
            {gameWon && (
                <div className="absolute inset-0 z-20 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-4 animate-fade-in">
                    <div className="bg-white rounded-2xl p-6 text-center shadow-2xl transform animate-scale-up">
                        <Trophy size={48} className="text-yellow-500 mx-auto mb-2 animate-bounce" />
                        <h3 className="text-xl font-bold text-gray-800">Excellent!</h3>
                        <p className="text-sm text-gray-500 mb-4">You cleared it in {moves} moves.</p>
                        <div className="flex justify-center gap-2 mb-4">
                            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                <Award size={12} /> +100 Pts
                            </span>
                        </div>
                        <button 
                            onClick={initializeGame}
                            className="bg-green-600 text-white px-6 py-2 rounded-xl font-bold text-sm shadow-lg hover:bg-green-700 transition-colors flex items-center gap-2 mx-auto"
                        >
                            <RotateCcw size={16} /> Play Again
                        </button>
                    </div>
                </div>
            )}

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h4 className="font-bold text-green-900 flex items-center gap-2 text-lg">
                        <Grid3X3 size={20} className="text-green-700"/> Satvik Match
                    </h4>
                    <p className="text-[10px] text-green-700 font-medium opacity-70">Pairs found: {score}/4 • Moves: {moves}</p>
                </div>
                <button 
                    onClick={initializeGame} 
                    className="p-2 bg-white/50 hover:bg-white rounded-full text-green-800 transition-colors"
                    title="Restart"
                >
                    <RotateCcw size={16} />
                </button>
            </div>
            
            <div className="grid grid-cols-4 gap-3">
                {cards.map((card, index) => (
                    <div 
                        key={card.id}
                        onClick={() => handleCardClick(index)}
                        className="aspect-square relative cursor-pointer group perspective-1000"
                    >
                        <div 
                            className={`w-full h-full rounded-xl transition-all duration-500 transform shadow-sm ${
                                card.isFlipped || card.isMatched 
                                ? 'bg-white rotate-y-180' 
                                : 'bg-gradient-to-br from-green-400 to-emerald-600'
                            } flex items-center justify-center`}
                            style={{ 
                                transformStyle: 'preserve-3d',
                                transform: card.isFlipped || card.isMatched ? 'rotateY(180deg)' : 'rotateY(0deg)'
                            }}
                        >
                            {/* Front (Hidden initially) */}
                            <div 
                                className="absolute inset-0 flex items-center justify-center text-3xl backface-hidden"
                                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                            >
                                {card.content}
                            </div>
                            
                            {/* Back (Visible initially) */}
                            <div 
                                className="absolute inset-0 flex items-center justify-center backface-hidden"
                                style={{ backfaceVisibility: 'hidden' }}
                            >
                                <Leaf className="text-white/40" size={24} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            <style>{`
                .perspective-1000 { perspective: 1000px; }
                .backface-hidden { backface-visibility: hidden; }
                .rotate-y-180 { transform: rotateY(180deg); }
                @keyframes scale-up {
                    from { transform: scale(0.8); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .animate-scale-up {
                    animation: scale-up 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
                }
            `}</style>
        </div>
    );
};

// --- BLOG MOCK DATA ---
const BLOGS = [
    {
        id: 1,
        title: "5 Ayurvedic Superfoods to Boost Immunity This Winter",
        category: "Ayurveda",
        source: "Fit Bharat Health",
        timeAgo: "2h ago",
        readTime: "3 min",
        color: "text-orange-700",
        bgColor: "bg-orange-100",
        icon: <Leaf className="text-orange-600" size={32} />
    },
    {
        id: 2,
        title: "Simple Yoga Asanas for Better Digestion After Meals",
        category: "Yoga",
        source: "Yoga Daily",
        timeAgo: "4h ago",
        readTime: "5 min",
        color: "text-blue-700",
        bgColor: "bg-blue-100",
        icon: <Sun className="text-blue-600" size={32} />
    },
    {
        id: 3,
        title: "Understanding Protein Sources for Indian Vegetarians",
        category: "Nutrition",
        source: "Diet & You",
        timeAgo: "6h ago",
        readTime: "4 min",
        color: "text-green-700",
        bgColor: "bg-green-100",
        icon: <Coffee className="text-green-600" size={32} />
    },
    {
        id: 4,
        title: "Mental Detox: The Importance of Stepping Away from Screens",
        category: "Wellness",
        source: "Mind Matters",
        timeAgo: "1d ago",
        readTime: "2 min",
        color: "text-purple-700",
        bgColor: "bg-purple-100",
        icon: <HeartPulse className="text-purple-600" size={32} />
    }
];

// --- MAIN VIEW COMPONENT ---

export const WellnessView: React.FC<WellnessViewProps> = ({ onEarnReward }) => {
  // QUIZ STATE
  const [quiz, setQuiz] = useState<QuizQuestion | null>(null);
  const [quizLoading, setQuizLoading] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const fetchQuiz = async (forceRefresh = false) => {
    setQuizLoading(true);
    setQuizSubmitted(false);
    setSelectedOption(null);
    const newQuiz = await generateHealthQuiz(forceRefresh);
    setQuiz(newQuiz);
    setQuizLoading(false);
  };

  useEffect(() => {
    // Use cached quiz on mount
    fetchQuiz(false);
  }, []);

  return (
    <div className="p-4 space-y-8 pb-24">
      
      {/* SECTION 1: DAILY QUIZ */}
      <div>
        <div className="flex items-center gap-2 mb-3">
             <BrainCircuit className="text-purple-600" />
             <h2 className="text-xl font-bold text-gray-800">Daily Health Quiz</h2>
        </div>
        
        <div className="bg-white rounded-2xl shadow-sm border border-purple-100 overflow-hidden">
            {quizLoading || !quiz ? (
                <div className="p-8 text-center text-gray-400">Loading challenge...</div>
            ) : (
                <div className="p-5">
                    <div className="flex justify-between items-start mb-4">
                        <span className="bg-purple-100 text-purple-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">Question of the day</span>
                        {quizSubmitted && (
                             selectedOption === quiz.correctAnswer 
                             ? <span className="text-green-600 text-xs font-bold flex items-center gap-1"><Trophy size={14}/> Correct!</span>
                             : <span className="text-red-500 text-xs font-bold">Incorrect</span>
                        )}
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-6">{quiz.question}</h3>
                    
                    <div className="space-y-3">
                        {quiz.options.map((option, idx) => {
                            let stateClass = "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"; // Default
                            
                            if (quizSubmitted) {
                                if (idx === quiz.correctAnswer) stateClass = "bg-green-100 border-green-300 text-green-800";
                                else if (idx === selectedOption) stateClass = "bg-red-50 border-red-200 text-red-700";
                                else stateClass = "opacity-50";
                            } else if (selectedOption === idx) {
                                stateClass = "bg-purple-50 border-purple-400 text-purple-800 ring-1 ring-purple-400";
                            }

                            return (
                                <button
                                    key={idx}
                                    disabled={quizSubmitted}
                                    onClick={() => setSelectedOption(idx)}
                                    className={`w-full text-left p-4 rounded-xl border transition-all ${stateClass} flex justify-between items-center`}
                                >
                                    {option}
                                    {quizSubmitted && idx === quiz.correctAnswer && (
                                        <svg 
                                            xmlns="http://www.w3.org/2000/svg" 
                                            width="18" 
                                            height="18" 
                                            viewBox="0 0 24 24" 
                                            fill="none" 
                                            stroke="currentColor" 
                                            strokeWidth="2" 
                                            strokeLinecap="round" 
                                            strokeLinejoin="round"
                                        >
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    )}
                                    {quizSubmitted && idx === selectedOption && idx !== quiz.correctAnswer && <X size={18} />}
                                </button>
                            );
                        })}
                    </div>

                    {!quizSubmitted ? (
                        <button 
                            onClick={() => {
                                setQuizSubmitted(true);
                                if (selectedOption === quiz.correctAnswer) {
                                    onEarnReward(20);
                                }
                            }}
                            disabled={selectedOption === null}
                            className="w-full mt-6 bg-purple-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-purple-200 disabled:opacity-50 disabled:shadow-none"
                        >
                            Submit Answer
                        </button>
                    ) : (
                        <div className="mt-6 bg-purple-50 p-4 rounded-xl border border-purple-100 animate-fade-in">
                            <p className="text-sm text-purple-900 font-medium"><span className="font-bold">Explanation:</span> {quiz.explanation}</p>
                            <button onClick={() => fetchQuiz(true)} className="mt-3 text-xs font-bold text-purple-600 underline">Next Question</button>
                        </div>
                    )}
                </div>
            )}
        </div>
      </div>

      {/* SECTION 2: GAMES */}
      <div>
        <div className="flex items-center gap-2 mb-3">
             <Gamepad2 className="text-blue-600" />
             <h2 className="text-xl font-bold text-gray-800">Mindful Games</h2>
        </div>
        <div className="space-y-4">
            <PranayamaGame onReward={onEarnReward} />
            <MemoryGame onReward={onEarnReward} />
        </div>
      </div>

      {/* SECTION 3: BLOGS (News Style) */}
      <div>
         <div className="flex items-center gap-2 mb-4">
             <BookOpen className="text-bharat-orange" />
             <h2 className="text-xl font-bold text-gray-800">Wellness Feed</h2>
        </div>
        <div className="space-y-4">
            {BLOGS.map(blog => (
                <div key={blog.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4 cursor-pointer hover:bg-gray-50 transition-colors">
                    {/* Left Content */}
                    <div className="flex-1 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <div className={`w-5 h-5 rounded-full ${blog.bgColor} flex items-center justify-center`}>
                                   <div className={`w-2 h-2 rounded-full ${blog.color.replace('text', 'bg')}`} />
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">{blog.source}</span>
                                <span className="text-[10px] text-gray-400">• {blog.timeAgo}</span>
                            </div>
                            <h3 className="font-serif text-lg font-bold text-gray-900 leading-snug line-clamp-3 mb-2">
                                {blog.title}
                            </h3>
                        </div>
                        <div className="flex items-center gap-4 mt-1">
                             <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">{blog.category}</span>
                             <div className="flex gap-3 ml-auto text-gray-400">
                                <Bookmark size={16} className="hover:text-gray-600" />
                                <Share2 size={16} className="hover:text-gray-600" />
                             </div>
                        </div>
                    </div>

                    {/* Right Thumbnail */}
                    <div className={`w-28 h-28 rounded-xl shrink-0 ${blog.bgColor} flex items-center justify-center relative overflow-hidden`}>
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent"></div>
                        {blog.icon}
                    </div>
                </div>
            ))}
             <button className="w-full py-3 text-center text-bharat-blue font-bold text-sm bg-blue-50 rounded-xl mt-2 hover:bg-blue-100 transition-colors">View All Articles</button>
        </div>
      </div>
    </div>
  );
};