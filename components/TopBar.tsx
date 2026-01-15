import React from 'react';
import { User, Activity } from 'lucide-react';

interface TopBarProps {
  onProfileClick: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onProfileClick }) => {
  return (
    <div className="fixed top-0 left-0 right-0 h-16 bg-white shadow-sm z-40 flex items-center justify-between px-4">
      <div className="flex items-center gap-2">
        <div className="bg-bharat-orange text-white p-1.5 rounded-lg">
          <Activity size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">FIT <span className="text-bharat-orange">BHARAT</span></h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Swasth Bharat, Samarth Bharat</p>
        </div>
      </div>
      <button 
        onClick={onProfileClick}
        className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors text-bharat-blue"
      >
        <User size={24} />
      </button>
    </div>
  );
};