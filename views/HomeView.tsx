import React, { useState, useEffect } from 'react';
import { AppView } from '../types';
import { Activity, Calendar, ChevronRight, Droplets, Sun, Moon, BrainCircuit, Sparkles, RefreshCcw } from 'lucide-react';
import { generateHealthTip } from '../services/geminiService';

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? "Good Morning" : currentHour < 18 ? "Good Afternoon" : "Good Evening";
  
  const [tip, setTip] = useState<string>("Loading your personalized health tip...");
  const [tipLoading, setTipLoading] = useState(false);

  const fetchTip = async (forceRefresh = false) => {
    setTipLoading(true);
    const newTip = await generateHealthTip(forceRefresh);
    setTip(newTip);
    setTipLoading(false);
  };

  useEffect(() => {
    // Load from cache if available on mount
    fetchTip(false);
  }, []);

  return (
    <div className="p-4 space-y-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Namaste, Rahul <span className="text-2xl">🙏</span></h2>
          <p className="text-gray-500 text-sm">{greeting} • Oct 24, 2024</p>
        </div>
        <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
          {currentHour < 18 ? <Sun size={20} /> : <Moon size={20} />}
        </div>
      </div>

      {/* Hero Card */}
      <div className="bg-gradient-to-r from-bharat-blue to-blue-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 h-full w-1/2 bg-white/5 skew-x-12 transform origin-bottom-right"></div>
        <div className="relative z-10">
          <p className="text-blue-200 text-sm mb-1">Overall Wellness Score</p>
          <div className="flex items-end gap-2">
            <h3 className="text-5xl font-bold">85</h3>
            <span className="text-lg mb-1 opacity-80">/ 100</span>
          </div>
          <p className="mt-2 text-sm text-blue-100">Excellent! You're maintaining a great routine.</p>
        </div>
      </div>

      {/* AI Insight Card */}
      <div className="bg-gradient-to-br from-indigo-900 to-bharat-blue rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles size={100} />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="text-yellow-400" size={20} />
            <h2 className="font-bold tracking-wide uppercase text-sm text-indigo-200">Fit Bharat AI Insight</h2>
          </div>
          
          <div className="mb-6 min-h-[60px] flex items-center">
             <p className={`text-lg font-medium leading-relaxed font-serif italic ${tipLoading ? 'animate-pulse opacity-70' : ''}`}>
              "{tip}"
            </p>
          </div>

          <button 
            onClick={() => fetchTip(true)}
            disabled={tipLoading}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all"
          >
            <RefreshCcw size={16} className={tipLoading ? 'animate-spin' : ''} />
            Get Another Tip
          </button>
        </div>
      </div>

      {/* Daily Quiz Teaser */}
      <div 
        onClick={() => onNavigate(AppView.WELLNESS)}
        className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-4 text-white shadow-lg flex items-center justify-between cursor-pointer active:scale-98 transition-transform"
      >
        <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
                <BrainCircuit size={24} className="text-white" />
            </div>
            <div>
                <h3 className="font-bold text-sm">Daily Health Quiz</h3>
                <p className="text-xs text-purple-100">Test your knowledge & win badges!</p>
            </div>
        </div>
        <div className="bg-white text-purple-700 px-3 py-1 rounded-full text-xs font-bold">
            Start
        </div>
      </div>

      {/* Snapshot Grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* Task Snapshot */}
        <button 
          onClick={() => onNavigate(AppView.TASKS)}
          className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-left hover:border-orange-200 transition-colors"
        >
          <div className="flex justify-between items-start mb-2">
            <div className="bg-orange-50 p-2 rounded-lg text-orange-600">
               <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10"/>
                  <path d="m9 12 2 2 4-4"/>
                </svg>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </div>
          <p className="text-gray-500 text-xs font-medium">Daily Tasks</p>
          <p className="text-lg font-bold text-gray-800">1/4 Done</p>
        </button>

        {/* Params Snapshot */}
        <button 
          onClick={() => onNavigate(AppView.PARAMETERS)}
          className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-left hover:border-green-200 transition-colors"
        >
           <div className="flex justify-between items-start mb-2">
            <div className="bg-green-50 p-2 rounded-lg text-green-600">
              <Activity size={20} />
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </div>
          <p className="text-gray-500 text-xs font-medium">Weight</p>
          <p className="text-lg font-bold text-gray-800">69.3 kg</p>
        </button>
      </div>

      {/* Next Checkup Card */}
      <div 
        onClick={() => onNavigate(AppView.CHECKUPS)}
        className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 cursor-pointer hover:bg-gray-50 transition-colors"
      >
        <div className="bg-blue-50 p-3 rounded-xl text-blue-600 shrink-0">
          <Calendar size={24} />
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-gray-800 text-sm">Next Checkup</h4>
          <p className="text-xs text-gray-500 mt-1">Dr. Sharma • General Physician</p>
          <p className="text-xs text-bharat-orange font-medium mt-1">Tomorrow, 10:00 AM</p>
        </div>
        <ChevronRight size={20} className="text-gray-300" />
      </div>

      {/* Quick Action - Water */}
      <div className="bg-blue-50 rounded-xl p-5 border border-blue-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-full shadow-sm text-blue-500">
             <Droplets size={20} fill="currentColor" />
          </div>
          <div>
            <h4 className="font-bold text-blue-900 text-sm">Hydration Tracker</h4>
            <p className="text-xs text-blue-700">4 / 8 glasses consumed</p>
          </div>
        </div>
        <button className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-md hover:bg-blue-700 active:scale-95 transition-all">
          + Add
        </button>
      </div>
    </div>
  );
};