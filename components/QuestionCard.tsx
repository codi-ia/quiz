import React from 'react';
import { QuizQuestion, Votes } from '../types';
import { OPTION_COLORS } from '../constants';
import Avatar from './Avatar';
import Timer from './Timer';
import { CheckIcon, TriangleIcon, DiamondIcon, SquareIcon, CircleIcon } from './Icons';

interface QuestionCardProps {
    question: QuizQuestion;
    votes: Votes;
    isAdmin: boolean;
    onShowResults: () => void;
    timeLeft: number;
    duration: number;
    userVote: number | null;
    onVote: (optionIndex: number) => void;
}

const ICONS = [
    <TriangleIcon key="triangle" />, 
    <DiamondIcon key="diamond" />, 
    <CircleIcon key="circle" />, 
    <SquareIcon key="square" />
];

const QuestionCard: React.FC<QuestionCardProps> = ({ question, votes, isAdmin, onShowResults, timeLeft, duration, userVote, onVote }) => {
    const totalVotesCasted = Object.values(votes).flat().length;

    return (
        <div className="animate-fade-in-up">
            <div className="flex justify-center mb-6">
                <Timer timeLeft={timeLeft} duration={duration} />
            </div>
            <h2 className="text-xl md:text-3xl font-bold text-center mb-8 h-24 flex items-center justify-center">{question.question}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {question.options.map((option, index) => {
                    const isCorrect = index === question.correctAnswer;
                    const color = OPTION_COLORS[index % OPTION_COLORS.length];
                    const isSelected = userVote === index;
                    const isDisabled = userVote !== null || isAdmin || timeLeft <= 0;

                    return (
                        <button 
                            key={index} 
                            disabled={isDisabled}
                            onClick={() => onVote(index)}
                            className={`relative p-4 rounded-lg flex items-center justify-between text-lg font-semibold transition-all duration-200 w-full text-left
                                ${color.bg} ${!isDisabled ? color.hover : ''} shadow-lg
                                ${isDisabled ? 'cursor-not-allowed opacity-70' : 'transform hover:scale-105'}
                                ${isSelected ? 'ring-4 ring-white ring-offset-2 ring-offset-purple-700' : ''}
                            `}
                        >
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-white/30 rounded">{ICONS[index % ICONS.length]}</div>
                                <span>{option}</span>
                            </div>
                            {isAdmin && isCorrect && <CheckIcon className="h-8 w-8 text-white" />}
                        </button>
                    );
                })}
            </div>

            <div className="mt-8 flex flex-col items-center">
                <div className="w-full h-10 flex items-center justify-center space-x-[-12px] mb-2 px-4">
                    {Object.values(votes).flat().map(user => (
                        <Avatar key={user} name={user} />
                    ))}
                </div>
                <p className="text-gray-300">{totalVotesCasted} votos</p>
                {isAdmin && (
                     <button
                        onClick={onShowResults}
                        className="mt-6 px-6 py-2 bg-yellow-500 text-gray-900 font-bold rounded-lg shadow-md hover:bg-yellow-400 transform transition-all duration-200"
                    >
                        Mostrar Resultados
                    </button>
                )}
                 {timeLeft === 0 && !isAdmin && <p className="mt-6 text-yellow-300">Esperando que el anfitrión muestre los resultados...</p>}
            </div>
        </div>
    );
};

export default QuestionCard;
