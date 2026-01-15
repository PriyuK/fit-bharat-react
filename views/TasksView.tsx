import React, { useState, useEffect } from 'react';
import { Task } from '../types';
import { Plus, X, Clock, Tag } from 'lucide-react';

const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Morning Yoga (Surya Namaskar)', completed: false, time: '07:00 AM', category: 'exercise', reminder: true },
  { id: '2', title: 'Drink Warm Water', completed: true, time: '07:30 AM', category: 'diet', reminder: false },
  { id: '3', title: 'Take Vitamin D Supplement', completed: false, time: '09:00 AM', category: 'medication', reminder: true },
  { id: '4', title: 'Evening Walk (30 mins)', completed: false, time: '06:00 PM', category: 'exercise', reminder: true },
];

export const TasksView: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem('fit_bharat_tasks');
      return saved ? JSON.parse(saved) : INITIAL_TASKS;
    } catch (e) {
      return INITIAL_TASKS;
    }
  });

  useEffect(() => {
    localStorage.setItem('fit_bharat_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskTime, setNewTaskTime] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<Task['category']>('general');

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const getProgress = () => {
    if (tasks.length === 0) return 0;
    const completed = tasks.filter(t => t.completed).length;
    return Math.round((completed / tasks.length) * 100);
  };

  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;

    // Format time if provided, else default
    let formattedTime = 'Anytime';
    if (newTaskTime) {
      const [hours, minutes] = newTaskTime.split(':');
      const hour = parseInt(hours);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const formattedHour = hour % 12 || 12;
      formattedTime = `${formattedHour}:${minutes} ${ampm}`;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      completed: false,
      time: formattedTime,
      category: newTaskCategory,
      reminder: true, // Always true automatically
    };

    setTasks([...tasks, newTask]);
    
    // Reset form
    setNewTaskTitle('');
    setNewTaskTime('');
    setNewTaskCategory('general');
    setIsAddModalOpen(false);
  };

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="bg-gradient-to-r from-bharat-orange to-orange-400 rounded-2xl p-6 text-white shadow-lg">
        <h2 className="text-lg font-semibold mb-2">Daily Progress</h2>
        <div className="flex items-end gap-2 mb-2">
          <span className="text-4xl font-bold">{getProgress()}%</span>
          <span className="mb-1 text-orange-100">completed</span>
        </div>
        <div className="w-full bg-black/20 rounded-full h-2">
          <div 
            className="bg-white rounded-full h-2 transition-all duration-500" 
            style={{ width: `${getProgress()}%` }}
          />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-4 px-1">Today's Goals</h3>
        <div className="space-y-3">
          {tasks.map((task) => (
            <div 
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={`flex items-center p-4 rounded-xl border transition-all duration-300 active:scale-[0.98] cursor-pointer ${
                task.completed 
                  ? 'bg-green-50 border-green-200' 
                  : 'bg-white border-gray-100 shadow-sm'
              }`}
            >
              <div className={`mr-4 shrink-0`}>
                {task.completed ? (
                  <div className="bg-green-100 rounded-full p-0.5 animate-pop flex items-center justify-center w-8 h-8">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="3" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      className="text-green-600"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                ) : (
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="text-gray-300"
                  >
                    <circle cx="12" cy="12" r="10"/>
                  </svg>
                )}
              </div>
              <div className="flex-1">
                <h4 className={`font-medium transition-colors duration-300 ${task.completed ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
                  {task.title}
                </h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-500 font-medium">
                    {task.time}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded font-medium capitalize ${
                    task.category === 'exercise' ? 'bg-blue-50 text-blue-600' :
                    task.category === 'diet' ? 'bg-green-50 text-green-600' :
                    task.category === 'medication' ? 'bg-purple-50 text-purple-600' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {task.category}
                  </span>
                  {task.reminder && !task.completed && (
                    <span className="text-bharat-orange flex items-center gap-1 text-[10px] font-medium bg-orange-50 px-2 py-0.5 rounded-full">
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          width="10" 
                          height="10" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="2" 
                          strokeLinecap="round" 
                          strokeLinejoin="round"
                        >
                          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                        </svg> 
                        Auto-remind
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
          {tasks.length === 0 && (
            <div className="text-center py-10 text-gray-400">
                <p>No tasks yet. Add one to get started!</p>
            </div>
          )}
        </div>
      </div>

      <button 
        onClick={() => setIsAddModalOpen(true)}
        className="fixed bottom-28 right-4 bg-bharat-blue text-white p-4 rounded-full shadow-lg shadow-blue-900/20 active:scale-90 transition-transform z-30"
      >
        <Plus size={24} />
      </button>

      {/* Add Task Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fade-in" style={{animationDuration: '0.2s'}}>
          <div className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-2xl animate-slide-up">
             {/* Header */}
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800">Add New Task</h3>
                <button onClick={() => setIsAddModalOpen(false)} className="p-2 bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200">
                    <X size={20} />
                </button>
             </div>

             {/* Form */}
             <div className="space-y-4">
                <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Task Title</label>
                    <input
                        type="text"
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        placeholder="e.g., Drink Green Tea"
                        className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-bharat-orange focus:ring-1 focus:ring-bharat-orange outline-none transition-all"
                        autoFocus
                    />
                </div>

                <div className="flex gap-3">
                    <div className="flex-1">
                        <label className="block text-xs font-medium text-gray-500 mb-1">Time</label>
                        <div className="relative">
                            <Clock size={16} className="absolute left-3 top-3.5 text-gray-400"/>
                            <input
                                type="time"
                                value={newTaskTime}
                                onChange={(e) => setNewTaskTime(e.target.value)}
                                className="w-full pl-9 p-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-bharat-orange outline-none"
                            />
                        </div>
                    </div>
                     <div className="flex-1">
                        <label className="block text-xs font-medium text-gray-500 mb-1">Category</label>
                        <div className="relative">
                            <Tag size={16} className="absolute left-3 top-3.5 text-gray-400"/>
                             <select
                                value={newTaskCategory}
                                onChange={(e) => setNewTaskCategory(e.target.value as any)}
                                className="w-full pl-9 p-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-bharat-orange outline-none appearance-none"
                            >
                                <option value="general">General</option>
                                <option value="exercise">Exercise</option>
                                <option value="diet">Diet</option>
                                <option value="medication">Medication</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="bg-orange-50 p-3 rounded-lg flex gap-2 items-center">
                     <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        className="text-bharat-orange"
                    >
                        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                    </svg>
                    <p className="text-xs text-orange-800 font-medium">Automatic reminder will be set.</p>
                </div>

                <button
                    onClick={handleAddTask}
                    disabled={!newTaskTitle.trim()}
                    className="w-full bg-bharat-orange text-white py-3.5 rounded-xl font-bold shadow-lg shadow-orange-200 mt-2 disabled:opacity-50 disabled:shadow-none hover:bg-orange-500 transition-colors"
                >
                    Add Task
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
        @keyframes pop {
            0% { transform: scale(0.5); opacity: 0; }
            70% { transform: scale(1.2); }
            100% { transform: scale(1); opacity: 1; }
        }
        .animate-pop {
            animation: pop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      `}</style>
    </div>
  );
};