import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

// --- ICONS (Inline SVGs for stability) ---
const Icons = {
  HeartPulse: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>,
  Activity: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
  Droplet: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>,
  Thermometer: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>,
  Wind: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>,
  Scale: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>,
  GlassWater: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15.2 22H8.8a2 2 0 0 1-2-1.79L5 3h14l-1.81 17.21A2 2 0 0 1 15.2 22Z"/><path d="M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0"/></svg>,
  Pencil: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>,
  X: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>,
  Save: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>,
  TrendingUp: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
};

// --- CONFIG ---
// Static configuration for parameters (never changes, so it won't be lost in localStorage)
const PARAM_CONFIG: Record<string, { 
  name: string; 
  unit: string; 
  range: string; 
  icon: React.ElementType; 
  color: string; 
  bgColor: string; 
}> = {
  hr: { name: 'Heart Rate', unit: 'bpm', range: '60-100 bpm', icon: Icons.HeartPulse, color: 'text-red-500', bgColor: 'bg-red-50' },
  bp: { name: 'Blood Pressure', unit: 'mmHg', range: '120/80 mmHg', icon: Icons.Activity, color: 'text-indigo-500', bgColor: 'bg-indigo-50' },
  spo2: { name: 'Blood Oxygen', unit: '%', range: '95-100%', icon: Icons.Droplet, color: 'text-blue-500', bgColor: 'bg-blue-50' },
  temp: { name: 'Body Temp', unit: '°F', range: '97°F - 99°F', icon: Icons.Thermometer, color: 'text-orange-500', bgColor: 'bg-orange-50' },
  resp: { name: 'Respiratory Rate', unit: 'breaths/min', range: '12-20 bpm', icon: Icons.Wind, color: 'text-teal-500', bgColor: 'bg-teal-50' },
  glucose: { name: 'Blood Glucose', unit: 'mg/dL', range: '70-100 / <140', icon: Icons.Droplet, color: 'text-pink-500', bgColor: 'bg-pink-50' },
  bmi: { name: 'BMI', unit: '', range: '18.5 - 24.9', icon: Icons.Scale, color: 'text-purple-500', bgColor: 'bg-purple-50' },
  hydration: { name: 'Hydration', unit: 'glasses', range: '8-10 /day', icon: Icons.GlassWater, color: 'text-cyan-500', bgColor: 'bg-cyan-50' },
};

// --- TYPES ---
interface ParameterValue {
  id: string;
  value: string;
  status: 'Normal' | 'High' | 'Low' | 'Warning' | 'Good';
}

// --- INITIAL STATE DATA ---
const INITIAL_VALUES: ParameterValue[] = [
  { id: 'hr', value: '72', status: 'Normal' },
  { id: 'bp', value: '120/80', status: 'Normal' },
  { id: 'spo2', value: '98', status: 'Normal' },
  { id: 'temp', value: '98.6', status: 'Normal' },
  { id: 'resp', value: '16', status: 'Normal' },
  { id: 'glucose', value: '95', status: 'Normal' },
  { id: 'bmi', value: '22.4', status: 'Normal' },
  { id: 'hydration', value: '6', status: 'Warning' },
];

const CHART_DATA = [
  { date: 'Mon', weight: 70, sugar: 95 },
  { date: 'Tue', weight: 69.8, sugar: 98 },
  { date: 'Wed', weight: 69.5, sugar: 92 },
  { date: 'Thu', weight: 69.4, sugar: 96 },
  { date: 'Fri', weight: 69.2, sugar: 94 },
  { date: 'Sat', weight: 69.5, sugar: 105 },
  { date: 'Sun', weight: 69.3, sugar: 97 },
];

export const ParametersView: React.FC = () => {
  // --- STATE ---
  const [paramValues, setParamValues] = useState<ParameterValue[]>(() => {
    try {
      const saved = localStorage.getItem('fit_bharat_params_v2'); // Use v2 to avoid conflicts with old bad data
      return saved ? JSON.parse(saved) : INITIAL_VALUES;
    } catch(e) {
      return INITIAL_VALUES;
    }
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [editValue2, setEditValue2] = useState(''); // For BP (Diastolic)

  // Chart readiness state to prevent "width(-1)" error
  const [isChartReady, setIsChartReady] = useState(false);

  // Save to local storage whenever params change
  useEffect(() => {
    localStorage.setItem('fit_bharat_params_v2', JSON.stringify(paramValues));
  }, [paramValues]);

  // Set chart ready after mount with a small delay to ensure layout is computed
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsChartReady(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // --- HANDLERS ---
  const handleEdit = (id: string, currentValue: string) => {
    setEditingId(id);
    if (id === 'bp') {
      const [sys, dia] = currentValue.split('/');
      setEditValue(sys);
      setEditValue2(dia);
    } else {
      setEditValue(currentValue);
      setEditValue2('');
    }
  };

  const calculateStatus = (id: string, val1: number, val2?: number): ParameterValue['status'] => {
    switch (id) {
      case 'hr': return (val1 >= 60 && val1 <= 100) ? 'Normal' : 'Warning';
      case 'bp': return (val1 < 130 && (val2 || 0) < 85) ? 'Normal' : 'High';
      case 'spo2': return val1 >= 95 ? 'Normal' : 'Low';
      case 'temp': return (val1 >= 97 && val1 <= 99.5) ? 'Normal' : 'High';
      case 'resp': return (val1 >= 12 && val1 <= 20) ? 'Normal' : 'Warning';
      case 'glucose': return (val1 >= 70 && val1 <= 140) ? 'Normal' : 'High';
      case 'bmi': return (val1 >= 18.5 && val1 <= 24.9) ? 'Normal' : (val1 < 18.5 ? 'Low' : 'High');
      case 'hydration': return val1 >= 8 ? 'Good' : 'Warning';
      default: return 'Normal';
    }
  };

  const handleSave = () => {
    if (!editingId) return;

    setParamValues(prev => prev.map(p => {
      if (p.id === editingId) {
        let newValue = editValue;
        let status: ParameterValue['status'] = 'Normal';

        if (p.id === 'bp') {
          newValue = `${editValue}/${editValue2}`;
          status = calculateStatus('bp', parseFloat(editValue), parseFloat(editValue2));
        } else {
          status = calculateStatus(p.id, parseFloat(editValue));
        }

        return { ...p, value: newValue, status };
      }
      return p;
    }));

    setEditingId(null);
  };

  return (
    <div className="p-4 space-y-8 pb-24">
      
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
             <Icons.Activity className="text-bharat-orange" size={24} /> My Vitals
           </h2>
           <p className="text-xs text-gray-500 mt-1">Track & maintain your health parameters</p>
        </div>
        <div className="text-xs font-medium bg-green-100 text-green-700 px-3 py-1 rounded-full">
           Last updated: Today
        </div>
      </div>

      {/* PARAMETERS GRID */}
      <div className="grid grid-cols-2 gap-3">
        {paramValues.map((p) => {
            const config = PARAM_CONFIG[p.id];
            // Safety check in case config is missing
            if (!config) return null;
            const IconComp = config.icon;

            return (
              <div 
                key={p.id}
                onClick={() => handleEdit(p.id, p.value)}
                className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 relative group cursor-pointer hover:border-blue-200 transition-all active:scale-95"
              >
                <div className={`absolute top-3 right-3 p-1.5 rounded-full bg-gray-50 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity`}>
                  <Icons.Pencil size={12} />
                </div>

                <div className="flex flex-col h-full justify-between">
                    <div>
                        <div className={`w-8 h-8 rounded-lg ${config.bgColor} ${config.color} flex items-center justify-center mb-3`}>
                            <IconComp size={18} />
                        </div>
                        <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">{config.name}</h3>
                        <div className="flex items-baseline gap-1">
                            <span className="text-xl font-bold text-gray-800">{p.value}</span>
                            <span className="text-[10px] text-gray-400 font-medium">{config.unit}</span>
                        </div>
                    </div>
                    
                    <div className="mt-3 pt-3 border-t border-gray-50">
                        <div className="flex justify-between items-center">
                            <span className="text-[9px] text-gray-400">Normal: {config.range}</span>
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                                p.status === 'Normal' || p.status === 'Good' ? 'bg-green-100 text-green-600' : 
                                p.status === 'Low' ? 'bg-yellow-100 text-yellow-600' :
                                'bg-red-100 text-red-600'
                            }`}>
                                {p.status}
                            </span>
                        </div>
                    </div>
                </div>
              </div>
            );
        })}
      </div>

      {/* CHARTS SECTION */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <Icons.TrendingUp size={18} className="text-bharat-blue" /> Weekly Trends
        </h3>
        
        {/* Weight Chart */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h4 className="text-sm font-semibold text-gray-600 mb-4">Body Weight Trend</h4>
          <div className="w-full h-40">
            {isChartReady ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={CHART_DATA}>
                  <defs>
                    <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9ca3af'}} />
                  <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="weight" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorWeight)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
               <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-xl">
                 <div className="w-6 h-6 border-2 border-gray-300 border-t-purple-500 rounded-full animate-spin"></div>
               </div>
            )}
          </div>
        </div>

        {/* Glucose Chart */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h4 className="text-sm font-semibold text-gray-600 mb-4">Blood Glucose History</h4>
          <div className="w-full h-40">
             {isChartReady ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={CHART_DATA}>
                  <defs>
                    <linearGradient id="colorSugar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9ca3af'}} />
                  <YAxis hide />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="sugar" stroke="#ec4899" strokeWidth={3} fillOpacity={1} fill="url(#colorSugar)" />
                </AreaChart>
              </ResponsiveContainer>
             ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-xl">
                 <div className="w-6 h-6 border-2 border-gray-300 border-t-pink-500 rounded-full animate-spin"></div>
               </div>
             )}
          </div>
        </div>
      </div>

      {/* EDIT MODAL */}
      {editingId && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fade-in">
           <div className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-2xl animate-slide-up">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800">
                    Update {PARAM_CONFIG[editingId]?.name}
                </h3>
                <button onClick={() => setEditingId(null)} className="p-2 bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200">
                    <Icons.X size={20} />
                </button>
              </div>

              <div className="space-y-4">
                  {editingId === 'bp' ? (
                      <div className="flex gap-4">
                          <div className="flex-1">
                              <label className="block text-xs font-medium text-gray-500 mb-1">Systolic (Top)</label>
                              <input 
                                type="number" 
                                value={editValue} 
                                onChange={(e) => setEditValue(e.target.value)}
                                className="w-full p-4 bg-gray-50 rounded-xl border text-xl font-bold text-center focus:border-bharat-blue outline-none"
                                placeholder="120"
                                autoFocus
                              />
                          </div>
                          <div className="flex items-center pt-6 text-gray-400">/</div>
                          <div className="flex-1">
                              <label className="block text-xs font-medium text-gray-500 mb-1">Diastolic (Bottom)</label>
                              <input 
                                type="number" 
                                value={editValue2} 
                                onChange={(e) => setEditValue2(e.target.value)}
                                className="w-full p-4 bg-gray-50 rounded-xl border text-xl font-bold text-center focus:border-bharat-blue outline-none"
                                placeholder="80"
                              />
                          </div>
                      </div>
                  ) : (
                      <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">Current Value ({PARAM_CONFIG[editingId]?.unit})</label>
                          <input 
                            type="number" 
                            step="0.1"
                            value={editValue} 
                            onChange={(e) => setEditValue(e.target.value)}
                            className="w-full p-4 bg-gray-50 rounded-xl border text-2xl font-bold text-center focus:border-bharat-blue outline-none"
                            placeholder="0"
                            autoFocus
                          />
                      </div>
                  )}

                  <div className="bg-blue-50 p-3 rounded-lg flex gap-2 items-start">
                    <div className="mt-0.5"><Icons.Pencil size={14} className="text-blue-500"/></div>
                    <p className="text-xs text-blue-700 leading-relaxed">
                        Normal range for this parameter is <span className="font-bold">{PARAM_CONFIG[editingId]?.range}</span>. 
                        Please consult a doctor if your readings are consistently out of range.
                    </p>
                  </div>

                  <button 
                    onClick={handleSave}
                    className="w-full bg-bharat-orange text-white py-3.5 rounded-xl font-bold shadow-lg shadow-orange-200 flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors"
                  >
                    <Icons.Save size={18} /> Save Reading
                  </button>
              </div>
           </div>
        </div>
      )}

      <style>{`
        @keyframes slide-up {
            from { transform: translateY(100%); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up {
            animation: slide-up 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
};