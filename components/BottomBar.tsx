import React from 'react';
import { ListTodo, Activity, CalendarCheck, Sparkles, Home } from 'lucide-react';
import { AppView } from '../types';

interface BottomBarProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
}

export const BottomBar: React.FC<BottomBarProps> = ({ currentView, onViewChange }) => {
  const tabs = [
    { id: AppView.HOME, icon: Home, label: 'Home' },
    { id: AppView.TASKS, icon: ListTodo, label: 'Tasks' },
    { id: AppView.PARAMETERS, icon: Activity, label: 'Params' },
    { id: AppView.CHECKUPS, icon: CalendarCheck, label: 'Checkups' },
    { id: AppView.WELLNESS, icon: Sparkles, label: 'Engage' },
  ];

  const activeIndex = tabs.findIndex(tab => tab.id === currentView);

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 w-[calc(100%-2rem)] max-w-[24rem] h-[60px] bg-transparent backdrop-blur-sm border border-white/30 rounded-full shadow-xl shadow-black/10 z-40 flex items-center justify-between px-2">
      
      {/* Sliding Pill Background */}
      <div 
        className="absolute bg-white/15 backdrop-blur-md border border-white/20 rounded-full transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] shadow-sm"
        style={{ 
          height: '48px', // Fits within the 60px container with some padding
          width: `calc((100% - 16px) / 5)`, // dynamically calculated based on 5 items and 16px padding (px-2)
          left: `calc(8px + ${activeIndex} * ((100% - 16px) / 5))`,
          top: '6px'
        }}
      />

      {tabs.map((tab) => {
        const isActive = currentView === tab.id;
        const Icon = tab.icon;
        
        return (
            <button
              key={tab.id}
              onClick={() => onViewChange(tab.id)}
              className="relative z-10 flex-1 h-full flex flex-col items-center justify-center gap-1 group"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              <div className={`relative transition-all duration-300 ${isActive ? '-translate-y-1' : 'translate-y-0 group-hover:-translate-y-0.5'}`}>
                 <Icon 
                    size={isActive ? 22 : 20} 
                    className={`transition-all duration-300 ${isActive ? 'text-rose-500 drop-shadow-sm' : 'text-gray-600 group-hover:text-gray-800'}`}
                    strokeWidth={isActive ? 2.5 : 2} 
                 />
              </div>
              
              {/* Label - Only visible when active */}
              <span className={`text-[9px] font-bold tracking-tight transition-all duration-300 absolute bottom-1.5 ${
                  isActive 
                  ? 'text-rose-600 opacity-100 scale-100 translate-y-0' 
                  : 'text-gray-500 opacity-0 scale-75 translate-y-2'
              }`}>
                {tab.label}
              </span>
            </button>
        );
      })}
    </div>
  );
};