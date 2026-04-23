/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RotateCcw, 
  GraduationCap,
  ChevronRight,
  Info
} from 'lucide-react';
import { QUIZ_QUESTIONS, Question } from './types';

type QuizState = 'idle' | 'playing' | 'finished';

export default function App() {
  const [gameState, setGameState] = useState<QuizState>('idle');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [userAnswers, setUserAnswers] = useState<{questionId: string, isCorrect: boolean}[]>([]);

  const startQuiz = () => {
    setGameState('playing');
    setCurrentIndex(0);
    setScore(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
    setUserAnswers([]);
  };

  const handleOptionSelect = (optionId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optionId);
  };

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];

  const submitAnswer = () => {
    if (!selectedOptionId || isAnswered) return;
    
    const isCorrect = selectedOptionId === currentQuestion.correctAnswerId;
    if (isCorrect) {
      setScore(s => s + 1);
    }
    
    setIsAnswered(true);
    setUserAnswers(prev => [...prev, { questionId: currentQuestion.id, isCorrect }]);
  };

  const nextQuestion = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex(i => i + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
    } else {
      setGameState('finished');
    }
  };

  const progress = ((currentIndex + (isAnswered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen bg-dark text-[#E0E0E0] font-sans flex flex-col p-4 md:p-8 overflow-hidden selection:bg-gold/30">
      <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col">
        
        {/* Header Navigation */}
        <header className="flex justify-between items-center mb-12 border-b border-white/10 pb-6">
          <div>
            <span className="text-gold text-[10px] font-semibold tracking-[0.2em] uppercase mb-1 block">English Grammar Mastery</span>
            <h1 className="text-2xl font-light tracking-tight italic font-serif text-white">
              Future Forms: <span className="font-bold border-b border-gold/30">be going to</span>
            </h1>
          </div>
          <div className="flex items-center gap-6 md:gap-8">
            <div className="text-right hidden sm:block">
              <p className="text-white/40 text-[10px] uppercase tracking-wider mb-1">Total Score</p>
              <p className="text-xl font-mono text-gold leading-none">{score}/{QUIZ_QUESTIONS.length}</p>
            </div>
            <div className="h-10 w-[1px] bg-white/10 hidden sm:block"></div>
            {gameState !== 'idle' && (
              <button 
                onClick={() => setGameState('idle')}
                className="px-6 py-2 border border-gold/30 text-gold text-xs hover:bg-gold/10 transition-colors uppercase tracking-[0.15em]"
              >
                Reset
              </button>
            )}
          </div>
        </header>

        <AnimatePresence mode="wait">
          {gameState === 'idle' && (
            <motion.div 
              key="idle"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex-1 flex flex-col items-center justify-center text-center max-w-2xl mx-auto"
            >
              <div className="space-y-6 mb-12">
                <p className="text-gold text-xs font-semibold tracking-[0.3em] uppercase">Begin Your Assessment</p>
                <h2 className="text-5xl md:text-6xl font-serif italic text-white leading-tight">
                  The Language of <br/><span className="text-gold font-bold not-italic">Intentions</span>
                </h2>
                <p className="text-white/50 text-lg leading-relaxed font-light">
                  A sophisticated evaluation of your ability to distinguish plans, intentions, and evidence-based predictions in the English language.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 w-full mb-12">
                <div className="p-8 bg-white/5 border border-white/10 flex flex-col items-center gap-3">
                  <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Future Plans</span>
                </div>
                <div className="p-8 bg-white/5 border border-white/10 flex flex-col items-center gap-3">
                  <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold">
                    <Info className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Predictions</span>
                </div>
              </div>

              <button 
                onClick={startQuiz}
                className="group px-16 py-5 bg-gold text-black font-bold uppercase tracking-[0.25em] text-sm shadow-[0_10px_40px_rgba(168,139,94,0.15)] hover:brightness-110 active:scale-95 transition-all flex items-center gap-4"
              >
                Commence Test
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}

          {gameState === 'playing' && (
            <motion.div 
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col"
            >
              {/* Progress Bar */}
              <div className="w-full bg-white/5 h-[2px] mb-12 relative">
                <motion.div 
                  className="absolute left-0 top-0 h-full bg-gold shadow-[0_0_15px_rgba(168,139,94,0.6)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.6, ease: "circOut" }}
                />
                <div className="absolute -top-7 left-0 text-[9px] uppercase text-gold tracking-[0.2em] font-mono">
                  Question {currentIndex + 1 < 10 ? `0${currentIndex + 1}` : currentIndex + 1} of {QUIZ_QUESTIONS.length}
                </div>
              </div>

              <main className="flex-1 flex flex-col items-center justify-center">
                <motion.div
                  key={currentQuestion.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="w-full text-center mb-12"
                >
                  <p className="text-white/40 text-sm italic font-serif mb-8 uppercase tracking-widest leading-relaxed">
                    Select the most appropriate form to complete the sentence.
                  </p>
                  <h3 className="text-3xl md:text-5xl text-white font-serif leading-snug tracking-tight">
                    {currentQuestion.text.split('___').map((part, i) => (
                      <span key={i}>
                        {part}
                        {i === 0 && (
                          <span className={`mx-2 px-4 border-b-2 transition-all duration-300 ${isAnswered ? 'border-gold text-gold' : 'border-gold/30 text-gold/40'}`}>
                            {selectedOptionId ? currentQuestion.options.find(o => o.id === selectedOptionId)?.text : "_______"}
                          </span>
                        )}
                      </span>
                    ))}
                  </h3>
                </motion.div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl px-4 lg:px-12 mb-12">
                  {currentQuestion.options.map((option, idx) => {
                    const letters = ['A', 'B', 'C', 'D'];
                    const isCorrect = option.id === currentQuestion.correctAnswerId;
                    const isSelected = selectedOptionId === option.id;
                    
                    return (
                      <button
                        key={option.id}
                        disabled={isAnswered}
                        onClick={() => handleOptionSelect(option.id)}
                        className={`
                          flex items-center p-6 border transition-all duration-300 group relative
                          ${isAnswered 
                            ? isCorrect 
                              ? 'bg-gold/10 border-gold/50 text-white' 
                              : isSelected 
                                ? 'bg-red-500/10 border-red-500/30 text-white/50' 
                                : 'bg-white/5 border-white/5 text-white/20'
                            : isSelected
                              ? 'bg-white/10 border-gold text-white shadow-[0_10px_30px_rgba(168,139,94,0.1)]'
                              : 'bg-white/5 border-white/10 text-white/70 hover:border-gold/40 hover:bg-white/[0.07]'
                          }
                        `}
                      >
                        <span className={`
                          w-8 h-8 rounded-full border flex items-center justify-center mr-6 text-[10px] font-mono transition-all
                          ${isAnswered && isCorrect ? 'bg-gold text-black border-gold' : ''}
                          ${isSelected && !isAnswered ? 'bg-gold text-black border-gold' : 'border-white/20 group-hover:border-gold/50'}
                        `}>
                          {letters[idx]}
                        </span>
                        <span className="text-xl font-light tracking-wide">{option.text}</span>
                        {isAnswered && isCorrect && (
                          <div className="absolute right-6 text-gold">
                            <CheckCircle2 className="w-5 h-5" />
                          </div>
                        )}
                        {isAnswered && isSelected && !isCorrect && (
                          <div className="absolute right-6 text-red-500/50">
                            <XCircle className="w-5 h-5" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {isAnswered && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="max-w-2xl w-full p-6 bg-white/[0.03] border-l-2 border-gold text-white/60 font-serif italic text-lg"
                    >
                      "{currentQuestion.explanation}"
                    </motion.div>
                  )}
                </AnimatePresence>
              </main>

              <footer className="mt-auto flex flex-col sm:flex-row justify-between items-center gap-6 border-t border-white/10 pt-8 mt-12 bg-dark">
                {!isAnswered ? (
                  <button
                    disabled={!selectedOptionId}
                    onClick={submitAnswer}
                    className={`
                      w-full sm:w-auto px-12 py-4 uppercase tracking-[0.2em] text-xs font-bold transition-all
                      ${selectedOptionId 
                        ? 'bg-gold text-black shadow-lg shadow-gold/10 hover:brightness-110 active:scale-95' 
                        : 'bg-white/5 text-white/20 border border-white/10 cursor-not-allowed'
                      }
                    `}
                  >
                    Confirm Answer
                  </button>
                ) : (
                  <>
                    <div className="text-white/40 uppercase tracking-[0.2em] text-[10px] flex items-center gap-3">
                      <GraduationCap className="w-4 h-4 text-gold/60" />
                      Concept Verified
                    </div>
                    <button
                      onClick={nextQuestion}
                      className="w-full sm:w-auto px-16 py-4 bg-white/10 border border-white/10 text-white font-bold uppercase tracking-[0.25em] text-xs hover:bg-white/20 transition-all flex items-center justify-center gap-3 group"
                    >
                      {currentIndex === QUIZ_QUESTIONS.length - 1 ? 'Finalize Test' : 'Proceed'}
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </>
                )}
              </footer>
            </motion.div>
          )}

          {gameState === 'finished' && (
            <motion.div 
              key="finished"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center space-y-12 py-12"
            >
              <div className="text-center space-y-4">
                <p className="text-gold text-xs font-semibold tracking-[0.4em] uppercase mb-4">Assessment Concluded</p>
                <div className="relative inline-block mb-8">
                  <div className="w-40 h-40 rounded-full border border-gold/20 flex flex-col items-center justify-center">
                    <span className="text-[10px] uppercase text-white/40 tracking-widest font-mono mb-1">Final Score</span>
                    <span className="text-5xl font-mono text-gold tracking-tighter">
                      {Math.round((score / QUIZ_QUESTIONS.length) * 100)}%
                    </span>
                  </div>
                  <motion.div 
                    initial={{ rotate: -15, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ delay: 0.5, type: 'spring' }}
                    className="absolute -top-2 -right-4 bg-gold text-black text-[9px] font-bold px-3 py-1 uppercase tracking-widest shadow-xl"
                  >
                    Complete
                  </motion.div>
                </div>
                
                <h2 className="text-4xl font-serif text-white italic">
                  {score === QUIZ_QUESTIONS.length ? "Mastery Achieved." : score >= QUIZ_QUESTIONS.length * 0.7 ? "Highly Proficient." : "Needs Review."}
                </h2>
                <p className="text-white/40 max-w-sm mx-auto font-light leading-relaxed">
                  You successfully navigated {score} out of {QUIZ_QUESTIONS.length} tense scenarios involving future intentions.
                </p>
              </div>

              <div className="w-full max-w-lg space-y-6">
                <div className="flex justify-between items-end border-b border-white/10 pb-2">
                  <span className="text-[10px] uppercase tracking-widest text-white/40 font-mono">Response Pattern</span>
                  <div className="flex gap-1.5 h-4 items-end">
                    {userAnswers.map((answer, i) => (
                      <div 
                        key={i} 
                        className={`w-4 transition-all duration-500`}
                        style={{ height: '100%', backgroundColor: answer.isCorrect ? '#A88B5E' : '#454545' }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={startQuiz}
                className="group px-12 py-5 border border-gold/30 text-gold font-bold uppercase tracking-[0.2em] text-xs hover:bg-gold hover:text-black transition-all flex items-center gap-3"
              >
                <RotateCcw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                Initialize Retake
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
