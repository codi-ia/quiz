import React, { useState, useEffect } from 'react';
import { QUIZ_QUESTIONS } from './constants';
import { Votes } from './types';
import QuestionCard from './components/QuestionCard';
import ResultsView from './components/ResultsView';
import FinalScore from './components/FinalScore';
import { CrownIcon } from './components/Icons';

type View = 'question' | 'results' | 'final';

interface QuizState {
  currentQuestionIndex: number;
  view: View;
  votes: Votes;
}

const QUIZ_STATE_KEY = 'codi-quiz-state';
const USER_ID_KEY = 'codi-quiz-user-id';

const getInitialState = (): QuizState => {
  try {
    const storedState = localStorage.getItem(QUIZ_STATE_KEY);
    if (storedState) {
      const parsed = JSON.parse(storedState);
      if ('currentQuestionIndex' in parsed && 'view' in parsed && 'votes' in parsed) {
          return parsed;
      }
    }
  } catch (error) {
    console.error("Failed to parse state from localStorage", error);
  }
  return {
    currentQuestionIndex: 0,
    view: 'question',
    votes: {},
  };
};

const TIMER_DURATION = 30;

const App: React.FC = () => {
    const [isAdmin] = useState(() => new URLSearchParams(window.location.search).has('admin'));
    const [userId] = useState(() => {
        let id = sessionStorage.getItem(USER_ID_KEY);
        if (!id) {
            const adjectives = ["Agile", "Bright", "Calm", "Daring", "Eager", "Fancy", "Jolly", "Keen", "Merry", "Proud"];
            const nouns = ["Alpaca", "Badger", "Cougar", "Dolphin", "Eagle", "Falcon", "Gecko", "Heron", "Ibex", "Jaguar"];
            const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
            const noun = nouns[Math.floor(Math.random() * nouns.length)];
            id = `${adj} ${noun}`;
            sessionStorage.setItem(USER_ID_KEY, id);
        }
        return id;
    });

    const [quizState, setQuizState] = useState<QuizState>(getInitialState);
    const { currentQuestionIndex, view, votes } = quizState;
    
    const [timeLeft, setTimeLeft] = useState(TIMER_DURATION);
    
    const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
    const userVote = Object.entries(votes).find(([, users]) => users.includes(userId))?.[0];
    const userVoteIndex = userVote !== undefined ? parseInt(userVote, 10) : null;

    useEffect(() => {
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === QUIZ_STATE_KEY && e.newValue) {
                try {
                    setQuizState(JSON.parse(e.newValue));
                } catch (error) {
                    console.error("Failed to parse state from storage event", error);
                }
            }
        };

        window.addEventListener('storage', handleStorageChange);

        if (isAdmin && !localStorage.getItem(QUIZ_STATE_KEY)) {
             localStorage.setItem(QUIZ_STATE_KEY, JSON.stringify(getInitialState()));
        }
        
        return () => window.removeEventListener('storage', handleStorageChange);
    }, [isAdmin]);

    useEffect(() => {
        if (view !== 'question') {
            return;
        }

        if (timeLeft <= 0) {
            return;
        }

        const timerId = setInterval(() => {
            setTimeLeft(prev => Math.max(0, prev - 1));
        }, 1000);

        return () => clearInterval(timerId);
    }, [view, timeLeft]);
    
    useEffect(() => {
        if (view === 'question') {
            setTimeLeft(TIMER_DURATION);
        }
    }, [view, currentQuestionIndex]);

    const updateQuizState = (newState: Partial<QuizState>) => {
        const updatedState = { ...quizState, ...newState };
        setQuizState(updatedState);
        localStorage.setItem(QUIZ_STATE_KEY, JSON.stringify(updatedState));
    };

    const handleNext = () => {
        if (!isAdmin) return;
        if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
            updateQuizState({
                currentQuestionIndex: currentQuestionIndex + 1,
                view: 'question',
                votes: {},
            });
        } else {
            updateQuizState({ view: 'final' });
        }
    };
    
    const handleShowResults = () => {
        if (!isAdmin) return;
        updateQuizState({ view: 'results' });
    }

    const handleVote = (optionIndex: number) => {
        if (userVoteIndex !== null || isAdmin || timeLeft <= 0) return;

        const newVotes = { ...votes };
        Object.keys(newVotes).forEach(key => {
            newVotes[Number(key)] = newVotes[Number(key)].filter(u => u !== userId);
        });

        if (!newVotes[optionIndex]) {
            newVotes[optionIndex] = [];
        }
        newVotes[optionIndex].push(userId);

        updateQuizState({ votes: newVotes });
    };

    const restartQuiz = () => {
        if (!isAdmin) return;
        updateQuizState({
            currentQuestionIndex: 0,
            votes: {},
            view: 'question',
        });
    };

    return (
        <div className="min-h-screen bg-gray-900 bg-gradient-to-br from-purple-900 via-gray-900 to-blue-900 text-white flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-black/20 backdrop-blur-sm"></div>
            <div className="w-full max-w-4xl mx-auto z-10">
                <header className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <CrownIcon />
                        <h1 className="text-2xl md:text-3xl font-bold tracking-wider text-yellow-300">CODI QUIZ 2024-2025</h1>
                    </div>
                    {isAdmin && (
                        <div className="flex items-center space-x-2 bg-yellow-300/10 border border-yellow-300/50 rounded-full px-3 py-1">
                            <span className="text-sm font-medium text-yellow-300">Admin Mode</span>
                        </div>
                    )}
                </header>

                <main className="bg-white/10 p-6 md:p-8 rounded-2xl shadow-2xl border border-white/20 backdrop-blur-lg">
                    {view !== 'final' && (
                        <div className="mb-4 text-center">
                            <p className="text-purple-300 font-semibold">Pregunta {currentQuestionIndex + 1} de {QUIZ_QUESTIONS.length}</p>
                            <div className="w-full bg-gray-700 rounded-full h-2.5 mt-2">
                                <div className="bg-gradient-to-r from-purple-500 to-blue-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}></div>
                            </div>
                        </div>
                    )}

                    {view === 'question' && (
                        <QuestionCard 
                            question={currentQuestion}
                            votes={votes}
                            isAdmin={isAdmin}
                            onShowResults={handleShowResults}
                            timeLeft={timeLeft}
                            duration={TIMER_DURATION}
                            userVote={userVoteIndex}
                            onVote={handleVote}
                        />
                    )}
                    {view === 'results' && (
                         <ResultsView 
                            question={currentQuestion}
                            votes={votes}
                            onNext={handleNext}
                            userVote={userVoteIndex}
                            isAdmin={isAdmin}
                        />
                    )}
                    {view === 'final' && <FinalScore onRestart={restartQuiz} isAdmin={isAdmin} />}
                </main>
            </div>
        </div>
    );
};

export default App;
