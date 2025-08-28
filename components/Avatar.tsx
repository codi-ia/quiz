
import React from 'react';

interface AvatarProps {
  name: string;
}

const COLORS = [
  'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 
  'bg-indigo-500', 'bg-pink-500', 'bg-purple-500', 'bg-teal-500'
];

const Avatar: React.FC<AvatarProps> = ({ name }) => {
  const charCodeSum = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const colorIndex = charCodeSum % COLORS.length;
  const color = COLORS[colorIndex];

  return (
    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${color} border-2 border-white/50 shadow-md`}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
};

export default Avatar;
