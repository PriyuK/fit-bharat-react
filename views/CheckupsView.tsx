import React, { useState } from 'react';
import { Checkup } from '../types';

export const CheckupsView: React.FC = () => {
  const [checkups, setCheckups] = useState<Checkup[]>([
    { id: '1', title: 'General Physician Review', date: 'Oct 24, 2024 • 10:00 AM', doctor: 'Dr. Sharma', status: 'upcoming', reminder: true },
    { id: '2', title: 'Dental Cleaning', date: 'Nov 05, 2024 • 04:00 PM', doctor: 'Dr. Patel', status: 'upcoming', reminder: true },
    { id: '3', title: 'Full Body Bloodwork', date: 'Sep 15, 2024 • 08:00 AM', doctor: 'Lab Corp', status: 'completed' },
    { id: '4', title: 'Eye Exam', date: 'Aug 01, 2024 • 11:30 AM', doctor: 'Dr. Verma', status: 'missed' },
  ]);

  const getUpcomingCount = () => checkups.filter(c => c.status === 'upcoming').length;

  return (
    <div className="p-4 space-y-6 pb-24">
      {getUpcomingCount() > 0 && (
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600 shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <div>
              <h3 className="font-semibold text-blue-900 text-sm">Upcoming Reminder</h3>
              <p className="text-blue-700 text-xs mt-1">You have {getUpcomingCount()} upcoming appointments. Notifications are active.</p>
            </div>
          </div>
      )}

      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-4 px-1">Scheduled Checkups</h3>
        <div className="space-y-4">
          {checkups.map((checkup) => (
            <div key={checkup.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group">
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                checkup.status === 'upcoming' ? 'bg-bharat-orange' : 
                checkup.status === 'completed' ? 'bg-green-500' : 'bg-red-400'
              }`} />
              
              <div className="flex justify-between items-start mb-2 pl-3">
                <h4 className="font-semibold text-gray-800">{checkup.title}</h4>
                <div className="flex items-center gap-2">
                    {checkup.status === 'upcoming' && (
                        <div className="flex items-center gap-1 bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full" title="Reminder Active">
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/><path d="M22 8c0-2.3-.8-4.3-2-6"/></svg>
                            <span className="text-[10px] font-bold">ON</span>
                        </div>
                    )}
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                    checkup.status === 'upcoming' ? 'bg-orange-50 text-orange-600' :
                    checkup.status === 'completed' ? 'bg-green-50 text-green-600' :
                    'bg-red-50 text-red-600'
                    }`}>
                    {checkup.status}
                    </span>
                </div>
              </div>
              
              <div className="pl-3 space-y-2">
                <div className="flex items-center text-sm text-gray-500">
                  <svg className="mr-2" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                  {checkup.date}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <svg className="mr-2" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>
                  {checkup.doctor}
                </div>
                {checkup.status === 'upcoming' && (
                  <div className="flex items-center text-sm text-gray-400">
                    <svg className="mr-2" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                    Max Super Speciality Hospital, Delhi
                  </div>
                )}
              </div>

              {checkup.status === 'upcoming' && (
                <div className="mt-4 pl-3 flex gap-2">
                  <button className="flex-1 bg-bharat-blue text-white text-xs font-medium py-2 rounded-lg hover:bg-blue-900 transition-colors">Reschedule</button>
                  <button className="flex-1 bg-gray-50 text-gray-600 text-xs font-medium py-2 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">Details</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <button className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-400 font-medium flex items-center justify-center gap-2 hover:bg-gray-50 hover:border-gray-400 transition-all">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
        Schedule New Checkup
      </button>
    </div>
  );
};