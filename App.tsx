import React, { useState, useEffect } from 'react';
import { TopBar } from './components/TopBar';
import { BottomBar } from './components/BottomBar';
import { HomeView } from './views/HomeView';
import { TasksView } from './views/TasksView';
import { ParametersView } from './views/ParametersView';
import { CheckupsView } from './views/CheckupsView';
import { WellnessView } from './views/WellnessView';
import { ProfileModal } from './components/ProfileModal';
import { AppView, ProfileView, UserStats } from './types';

const App = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [currentProfileView, setCurrentProfileView] = useState<ProfileView>(ProfileView.MAIN);

  // Gamification State
  const [userStats, setUserStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('fit_bharat_stats');
    return saved ? JSON.parse(saved) : { points: 0, badges: [] };
  });

  useEffect(() => {
    localStorage.setItem('fit_bharat_stats', JSON.stringify(userStats));
  }, [userStats]);

  const handleEarnReward = (points: number, badge?: string) => {
    setUserStats(prev => {
      const newBadges = badge && !prev.badges.includes(badge) 
        ? [...prev.badges, badge] 
        : prev.badges;
      
      return {
        points: prev.points + points,
        badges: newBadges
      };
    });
  };

  const handleProfileClose = () => {
    setIsProfileOpen(false);
    // Reset to main view after a delay so the animation looks smooth
    setTimeout(() => setCurrentProfileView(ProfileView.MAIN), 300);
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.HOME:
        return <HomeView onNavigate={setCurrentView} />;
      case AppView.TASKS:
        return <TasksView />;
      case AppView.PARAMETERS:
        return <ParametersView />;
      case AppView.CHECKUPS:
        return <CheckupsView />;
      case AppView.WELLNESS:
        return <WellnessView onEarnReward={handleEarnReward} />;
      default:
        return <HomeView onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-bharat-orange selection:text-white">
      <TopBar onProfileClick={() => setIsProfileOpen(true)} />
      
      <main className="pt-20 pb-20 max-w-2xl mx-auto min-h-screen">
        <div className="animate-fade-in">
          {renderView()}
        </div>
      </main>

      <BottomBar currentView={currentView} onViewChange={setCurrentView} />

      <ProfileModal 
        isOpen={isProfileOpen} 
        onClose={handleProfileClose}
        onNavigate={setCurrentProfileView}
        currentProfileView={currentProfileView}
        userStats={userStats}
      />

      <style>{`
        @keyframes slide-in-right {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

export default App;