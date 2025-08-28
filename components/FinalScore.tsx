import React from 'react';
import { PartyPopperIcon } from './Icons';

interface FinalScoreProps {
    onRestart: () => void;
    isAdmin: boolean;
}

const FinalScore: React.FC<FinalScoreProps> = ({ onRestart, isAdmin }) => {
    return (
        <div className="text-center py-10 flex flex-col items-center animate-fade-in">
            <PartyPopperIcon />
            <h2 className="text-4xl font-extrabold mt-4 bg-gradient-to-r from-yellow-300 to-orange-400 text-transparent bg-clip-text">¡Quiz Completado!</h2>
            <p className="text-gray-300 mt-2 text-lg">Gracias por participar.</p>
            {isAdmin && (
                <button
                    onClick={onRestart}
                    className="mt-8 px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-500 text-white font-bold rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300 focus:outline-none focus:ring-4 focus:ring-purple-300"
                >
                    Jugar de Nuevo
                </button>
            )}
        </div>
    );
};

export default FinalScore;
