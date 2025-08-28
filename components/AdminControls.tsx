
import React from 'react';

interface AdminControlsProps {
    isAdmin: boolean;
    setIsAdmin: (isAdmin: boolean) => void;
}

const AdminControls: React.FC<AdminControlsProps> = ({ isAdmin, setIsAdmin }) => {
    return (
        <div className="flex items-center space-x-2">
            <span className={`text-sm font-medium ${isAdmin ? 'text-yellow-300' : 'text-gray-400'}`}>
                Admin Mode
            </span>
            <label htmlFor="admin-toggle" className="relative inline-flex items-center cursor-pointer">
                <input 
                    type="checkbox" 
                    id="admin-toggle" 
                    className="sr-only peer" 
                    checked={isAdmin}
                    onChange={() => setIsAdmin(!isAdmin)}
                />
                <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-focus:ring-2 peer-focus:ring-purple-500 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
            </label>
        </div>
    );
};

export default AdminControls;
