
import React from 'react';

export const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6 text-green-400"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const CrownIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-yellow-300" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 2a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L10 13.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.192L2.164 8.124a.75.75 0 01.416-1.28l4.21-.61L9.327 2.418A.75.75 0 0110 2z" />
    </svg>
);

export const PartyPopperIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-yellow-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 4.5a3 3 0 0 0 0 6m15 0a3 3 0 0 1 0-6"/><path d="M8 14v2"/><path d="M12 12v4"/><path d="M16 14v2"/><path d="M12 22a2 2 0 0 0 2-2V14a2 2 0 0 0-4 0v6a2 2 0 0 0 2 2Z"/>
    </svg>
);

export const TriangleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className || "w-6 h-6"} fill="currentColor">
        <polygon points="50 15, 100 85, 0 85" />
    </svg>
);

export const DiamondIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className || "w-6 h-6"} fill="currentColor">
        <polygon points="50 0, 100 50, 50 100, 0 50" />
    </svg>
);

export const SquareIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className || "w-6 h-6"} fill="currentColor">
        <rect width="80" height="80" x="10" y="10" />
    </svg>
);

export const CircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className || "w-6 h-6"} fill="currentColor">
        <circle cx="50" cy="50" r="45" />
    </svg>
);
