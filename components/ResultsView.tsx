import React from 'react';
import { QuizQuestion, Votes } from '../types';
import ProgressBar from './ProgressBar';
import { CheckIcon } from './Icons';
import { OPTION_COLORS } from '../constants';

interface ResultsViewProps {
    question: QuizQuestion;
    votes: Votes;
    onNext: () => void;
    userVote: number | null;
    isAdmin: boolean;
}

const ResultsView: React.FC<ResultsViewProps> = ({ question, votes, onNext, userVote, isAdmin }) => {
    const totalVotesCasted = Object.values(votes).flat().length;

    return (
        <div className="animate-fade-in">
            <h2 className="text-xl md:text-3xl font-bold text-center mb-8">{question.question}</h2>

            <div className="space-y-4">
                {question.options.map((option, index) => {
                    const isCorrect = index === question.correctAnswer;
                    const voteCount = votes[index]?.length || 0;
                    const percentage = totalVotesCasted > 0 ? (voteCount / totalVotesCasted) * 100 : 0;
                    const color = OPTION_COLORS[index % OPTION_COLORS.length];
                    const didUserVoteForThis = userVote === index;

                    return (
                        <div key={index} className={`p-4 rounded-lg border-2 ${isCorrect ? 'border-green-400 shadow-lg shadow-green-400/20' : 'border-transparent'} ${didUserVoteForThis ? 'bg-white/10' : 'bg-black/20'}`}>
                            <div className="flex justify-between items-center mb-2">
                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-lg">{option}</span>
                                    {isCorrect && <CheckIcon />}
                                    {didUserVoteForThis && <span className="text-xs font-bold bg-blue-500 text-white px-2 py-0.5 rounded-full">Tu Voto</span>}
                                </div>
                                <span className="font-semibold text-gray-300">{voteCount} votos</span>
                            </div>
                            <ProgressBar percentage={percentage} colorClass={isCorrect ? 'bg-green-400' : color.bg} />
                        </div>
                    );
                })}
            </div>

            {isAdmin && (
                <div className="text-center mt-8">
                    <button
                        onClick={onNext}
                        className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-500 text-white font-bold rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300 focus:outline-none focus:ring-4 focus:ring-purple-300"
                    >
                        Siguiente
                    </button>
                </div>
            )}
        </div>
    );
};

export default ResultsView;
