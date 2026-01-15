import React from 'react';
import { ProfileView, UserStats } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: ProfileView) => void;
  currentProfileView: ProfileView;
  userStats: UserStats;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose, onNavigate, currentProfileView, userStats }) => {
  if (!isOpen) return null;

  const getBadgeIcon = (name: string) => {
    if (name.includes('Sharp Mind')) return <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.97-3.284"/><path d="M17.97 14.716A4 4 0 0 1 18 18"/></svg>;
    if (name.includes('Breath')) return <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>;
    return <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
  };

  const renderContent = () => {
    switch (currentProfileView) {
      case ProfileView.ABOUT_DR:
        return (
          <div className="space-y-4">
             <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                    <span className="text-2xl">👨‍⚕️</span>
                </div>
                <div>
                    <h3 className="text-xl font-bold text-gray-900">Dr. Lalit Makhija</h3>
                    <p className="text-sm text-gray-500">Senior Consultant & Surgeon</p>
                </div>
             </div>
             <p className="text-gray-600 leading-relaxed">
               Dr. Lalit Makhija is a renowned specialist dedicated to the holistic well-being of his patients. With over 20 years of experience in plastic and reconstructive surgery, he advocates for a preventive approach to health through the Fit Bharat initiative.
             </p>
             <div className="bg-blue-50 p-4 rounded-xl">
               <h4 className="font-semibold text-blue-900 mb-2">Specializations</h4>
               <ul className="list-disc list-inside text-sm text-blue-800 space-y-1">
                 <li>Reconstructive Surgery</li>
                 <li>Aesthetic Medicine</li>
                 <li>Holistic Health Management</li>
               </ul>
             </div>
          </div>
        );
      case ProfileView.ABOUT_APP:
        return (
          <div className="space-y-4 text-center py-6">
            <div className="w-20 h-20 bg-bharat-orange mx-auto rounded-2xl flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">FIT BHARAT</h3>
            <p className="text-gray-500">Version 1.0.0</p>
            <p className="text-gray-600 mt-4">
              Fit Bharat is India's premier health companion, designed to empower every citizen with tools for a healthier lifestyle. From task tracking to AI-driven insights, we are committed to building a Swasth Bharat.
            </p>
            <p className="text-xs text-gray-400 mt-8">© 2024 Fit Bharat Initiative. All rights reserved.</p>
          </div>
        );
      case ProfileView.DOCTOR:
        return (
            <div className="space-y-4">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100 text-center">
                    <svg className="mx-auto text-green-600 mb-4" xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    <h3 className="text-lg font-bold text-green-900 mb-2">Emergency Hotline</h3>
                    <p className="text-2xl font-bold text-green-700">108</p>
                    <p className="text-xs text-green-600 mt-2">24/7 National Ambulance Service</p>
                </div>
                
                <h4 className="font-semibold text-gray-800 mt-6 mb-2">Consultation Booking</h4>
                <div className="bg-white p-4 rounded-xl border shadow-sm">
                    <p className="text-sm text-gray-600 mb-4">Book a priority appointment with our panel of experts.</p>
                    <button className="w-full bg-bharat-blue text-white py-3 rounded-lg font-medium">Book Video Consult</button>
                    <button className="w-full mt-2 bg-gray-100 text-gray-700 py-3 rounded-lg font-medium">Find Nearby Clinic</button>
                </div>
            </div>
        );
        case ProfileView.REPORTS:
            return (
                <div className="space-y-3">
                    {['Blood Test - Oct 2024', 'Annual Checkup - 2023', 'MRI Scan - Knee', 'Vaccination Certificate'].map((report, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                            <div className="flex items-center gap-3">
                                <div className="bg-white p-2 rounded-lg shadow-sm text-red-500">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>
                                </div>
                                <span className="font-medium text-gray-700">{report}</span>
                            </div>
                            <svg className="text-gray-400" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                        </div>
                    ))}
                    <button className="w-full mt-4 py-3 text-bharat-blue font-medium text-sm">Download All History</button>
                </div>
            );
        case ProfileView.MANAGEMENT:
            return (
                <div className="space-y-4">
                    <div className="bg-white p-4 border rounded-xl">
                        <label className="block text-xs text-gray-500 mb-1">Full Name</label>
                        <input type="text" defaultValue="Rahul Kumar" className="w-full font-medium text-gray-800 outline-none" />
                    </div>
                    <div className="bg-white p-4 border rounded-xl">
                        <label className="block text-xs text-gray-500 mb-1">Email</label>
                        <input type="email" defaultValue="rahul.k@example.com" className="w-full font-medium text-gray-800 outline-none" />
                    </div>
                    <div className="bg-white p-4 border rounded-xl">
                        <label className="block text-xs text-gray-500 mb-1">Phone</label>
                        <input type="tel" defaultValue="+91 98765 43210" className="w-full font-medium text-gray-800 outline-none" />
                    </div>
                    <button className="w-full bg-bharat-orange text-white py-3 rounded-xl font-bold shadow-lg shadow-orange-200">Save Changes</button>
                </div>
            );
      default: // MAIN MENU
        return (
          <div className="space-y-4">
            
            {/* Gamification Stats Card */}
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-4 rounded-xl text-white shadow-lg mb-4">
                <div className="flex justify-between items-center mb-3">
                    <div>
                        <p className="text-xs font-bold text-yellow-100 uppercase tracking-wider">Total Rewards</p>
                        <div className="flex items-center gap-2">
                            <span className="text-3xl font-bold">{userStats.points}</span>
                            <span className="text-sm font-medium opacity-90">Points</span>
                        </div>
                    </div>
                    <div className="bg-white/20 p-2 rounded-lg">
                        <svg className="text-white" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
                    </div>
                </div>
                {userStats.badges.length > 0 && (
                    <div className="pt-3 border-t border-white/20">
                        <p className="text-[10px] font-bold text-yellow-100 uppercase tracking-wider mb-2">Earned Badges</p>
                        <div className="flex flex-wrap gap-2">
                            {userStats.badges.map((badge, idx) => (
                                <div key={idx} className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full text-xs font-medium">
                                    {getBadgeIcon(badge)}
                                    {badge}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {userStats.badges.length === 0 && (
                    <p className="text-xs text-yellow-100 mt-2">Play games in the Engage tab to earn badges!</p>
                )}
            </div>

            <div className="space-y-2">
                <button onClick={() => onNavigate(ProfileView.MANAGEMENT)} className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100">
                <div className="flex items-center gap-3 text-gray-700">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <span className="font-medium">Profile Management</span>
                </div>
                <svg className="text-gray-400" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </button>
                <button onClick={() => onNavigate(ProfileView.REPORTS)} className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100">
                <div className="flex items-center gap-3 text-gray-700">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>
                    <span className="font-medium">My Reports</span>
                </div>
                <svg className="text-gray-400" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </button>
                <button onClick={() => onNavigate(ProfileView.DOCTOR)} className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100">
                <div className="flex items-center gap-3 text-gray-700">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    <span className="font-medium">Contact a Doctor</span>
                </div>
                <svg className="text-gray-400" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </button>
                <button onClick={() => onNavigate(ProfileView.ABOUT_APP)} className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100">
                <div className="flex items-center gap-3 text-gray-700">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                    <span className="font-medium">About Fit Bharat App</span>
                </div>
                <svg className="text-gray-400" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </button>
                <button onClick={() => onNavigate(ProfileView.ABOUT_DR)} className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100">
                <div className="flex items-center gap-3 text-gray-700">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <span className="font-medium">About Dr. Lalit Makhija</span>
                </div>
                <svg className="text-gray-400" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </button>
                <button onClick={() => alert('Logged out successfully')} className="w-full flex items-center justify-between p-4 bg-red-50 rounded-xl hover:bg-red-100 mt-4 text-red-600">
                <div className="flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
                    <span className="font-medium">Log Out</span>
                </div>
                </button>
            </div>
          </div>
        );
    }
  };

  const getTitle = () => {
    switch(currentProfileView) {
        case ProfileView.MAIN: return "Account";
        case ProfileView.MANAGEMENT: return "Edit Profile";
        case ProfileView.REPORTS: return "Medical Reports";
        case ProfileView.DOCTOR: return "Contact Doctor";
        case ProfileView.ABOUT_APP: return "About Us";
        case ProfileView.ABOUT_DR: return "Our Expert";
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      {/* Modal Content */}
      <div className="relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
        <div className="p-4 border-b flex items-center justify-between bg-gray-50">
          <div className="flex items-center gap-3">
            {currentProfileView !== ProfileView.MAIN && (
                <button onClick={() => onNavigate(ProfileView.MAIN)} className="p-1 hover:bg-gray-200 rounded-full">
                    <svg className="rotate-180" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </button>
            )}
            <h2 className="text-lg font-bold text-gray-800">{getTitle()}</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};