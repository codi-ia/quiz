
import React from 'react';

interface TimerProps {
    timeLeft: number;
    duration: number;
}

const Timer: React.FC<TimerProps> = ({ timeLeft, duration }) => {
    const radius = 50;
    const stroke = 8;
    const normalizedRadius = radius - stroke / 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const progress = timeLeft / duration;
    const offset = circumference - progress * circumference;

    let color = 'text-purple-400';
    if (timeLeft <= 10 && timeLeft > 5) {
        color = 'text-yellow-400';
    } else if (timeLeft <= 5) {
        color = 'text-red-500';
    }

    return (
        <div className="relative w-28 h-28">
            <svg
                className="w-full h-full"
                viewBox={`0 0 ${radius * 2 + stroke} ${radius * 2 + stroke}`}
                >
                <circle
                    className="text-gray-700"
                    strokeWidth={stroke}
                    stroke="currentColor"
                    fill="transparent"
                    r={normalizedRadius}
                    cx={radius + stroke / 2}
                    cy={radius + stroke / 2}
                />
                <circle
                    className={`${color} transition-all duration-1000 ease-linear`}
                    strokeWidth={stroke}
                    strokeDasharray={circumference + ' ' + circumference}
                    style={{ strokeDashoffset: offset, transitionProperty: 'stroke-dashoffset, color' }}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r={normalizedRadius}
                    cx={radius + stroke / 2}
                    cy={radius + stroke / 2}
                    transform={`rotate(-90 ${radius + stroke / 2} ${radius + stroke / 2})`}
                />
            </svg>
            <span className={`absolute inset-0 flex items-center justify-center text-4xl font-bold ${color} transition-colors duration-1000 ease-linear`}>
                {timeLeft}
            </span>
        </div>
    );
};

export default Timer;
