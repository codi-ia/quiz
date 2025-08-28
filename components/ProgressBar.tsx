
import React from 'react';

interface ProgressBarProps {
    percentage: number;
    colorClass: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ percentage, colorClass }) => {
    return (
        <div className="w-full bg-gray-700/50 rounded-full h-4 overflow-hidden">
            <div
                className={`h-4 rounded-full transition-all duration-1000 ease-out ${colorClass}`}
                style={{ width: `${percentage}%` }}
            ></div>
        </div>
    );
};

export default ProgressBar;
