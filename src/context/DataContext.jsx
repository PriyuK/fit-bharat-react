import { createContext, useState, useContext, useEffect } from 'react';
import { workoutsData, dietsData } from '../data/mockData';
import { checkupGuidelines as initialGuidelines } from '../data/checkupGuidelines';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
    // Helper to load from LocalStorage
    const loadFromStorage = (key, fallback) => {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    };

    // State Initialization with LocalStorage
    const [workouts, setWorkouts] = useState(() => loadFromStorage('fb_workouts', workoutsData));
    const [dietPlans, setDietPlans] = useState(() => loadFromStorage('fb_dietPlans', dietsData));
    const [users, setUsers] = useState(() => loadFromStorage('fb_users', [
        { id: 1, name: "Rahul Sharma", email: "rahul@example.com", status: "Active", joinDate: "2024-01-15", plan: "Premium", age: 34, gender: "Male", height: 175 },
        { id: 2, name: "Priya Singh", email: "priya@example.com", status: "Active", joinDate: "2024-02-10", plan: "Free", age: 28, gender: "Female", height: 162 },
        { id: 3, name: "Amit Kumar", email: "amit@example.com", status: "Inactive", joinDate: "2023-11-05", plan: "Free", age: 45, gender: "Male", height: 180 },
        { id: 4, name: "Sneha Patel", email: "sneha@example.com", status: "Active", joinDate: "2024-03-22", plan: "Pro", age: 52, gender: "Female", height: 158 },
        { id: 5, name: "Vikram Malhotra", email: "vikram@example.com", status: "Suspended", joinDate: "2023-12-12", plan: "Premium", age: 39, gender: "Male", height: 172 },
    ]));

    const [tasks, setTasks] = useState(() => loadFromStorage('fb_tasks', [
        { id: 1, patientId: 1, patientName: "Rahul Sharma", task: "Morning Jog 5km", group: "Physical", frequency: "Daily", assignedDate: "2023-10-25", status: "Completed" },
        { id: 2, patientId: 4, patientName: "Sneha Patel", task: "Meditation 15 min", group: "Mental", frequency: "Daily", assignedDate: "2023-10-26", status: "Pending" },
        { id: 3, patientId: 1, patientName: "Rahul Sharma", task: "Community Meetup", group: "Social", frequency: "Weekly", assignedDate: "2023-10-27", status: "Pending" },
        { id: 4, patientId: 2, patientName: "Priya Singh", task: "High Protein Diet", group: "Physical", frequency: "Daily", assignedDate: "2024-01-01", status: "Completed" },
        { id: 5, patientId: 2, patientName: "Priya Singh", task: "Reading 30 min", group: "Mental", frequency: "Daily", assignedDate: "2024-01-02", status: "Pending" },
    ]));

    const [healthRecords, setHealthRecords] = useState(() => loadFromStorage('fb_healthRecords', [
        { id: 1, patientId: 1, patientName: "Rahul Sharma", type: "Heart Rate (Pulse)", value: "72", unit: "bpm", date: "2023-10-25", time: "08:00" },
        { id: 2, patientId: 4, patientName: "Sneha Patel", type: "Blood Pressure", value: "118/78", unit: "mmHg", date: "2023-10-26", time: "09:30" },
        { id: 3, patientId: 1, patientName: "Rahul Sharma", type: "Blood Glucose (Fasting)", value: "95", unit: "mg/dL", date: "2023-10-27", time: "07:15" },
        { id: 4, patientId: 2, patientName: "Priya Singh", type: "Blood Oxygen Level (SpO2)", value: "98", unit: "%", date: "2024-03-01", time: "10:00" },
        { id: 5, patientId: 1, patientName: "Rahul Sharma", type: "Body Temperature", value: "98.6", unit: "°F", date: "2024-03-02", time: "11:30" },
        { id: 6, patientId: 4, patientName: "Sneha Patel", type: "Heart Rate (Pulse)", value: "88", unit: "bpm", date: "2024-03-03", time: "09:00" },
        { id: 7, patientId: 2, patientName: "Priya Singh", type: "Body Mass Index (BMI)", value: "22.5", unit: "kg/m²", date: "2024-03-04", time: "08:00" },
    ]));

    const [checkups, setCheckups] = useState(() => loadFromStorage('fb_checkups', [
        { id: 1, patientId: 1, patientName: "Rahul Sharma", type: "Annual Physical Exam", date: "2023-11-15", time: "10:00", status: "Scheduled", notes: "Fasting required (12 hours)" },
        { id: 2, patientId: 4, patientName: "Sneha Patel", type: "Dental Cleaning & Checkup", date: "2023-10-20", time: "14:30", status: "Completed", notes: "Routine cleaning" },
        { id: 3, patientId: 1, patientName: "Rahul Sharma", type: "Eye Examination", date: "2023-10-30", time: "11:00", status: "Completed", notes: "" },
        { id: 4, patientId: 2, patientName: "Priya Singh", type: "Full Body Checkup", date: "2024-02-15", time: "09:00", status: "Completed", notes: "Everything normal" },
    ]));

    const [healthTips, setHealthTips] = useState(() => loadFromStorage('fb_healthTips', [
        { id: 1, title: "10 Tips for Better Sleep", content: "Sleep is essential for recovery...", author: "Dr. Lalit", category: "Wellness", status: "Published", date: "2023-10-15" },
        { id: 2, title: "Benefits of Morning Yoga", content: "Yoga helps in flexibility and mindfulness...", author: "Admin", category: "Fitness", status: "Draft", date: "2023-10-20" },
    ]));

    const [checkupGuidelines, setCheckupGuidelines] = useState(() => loadFromStorage('fb_checkupGuidelines', initialGuidelines));

    const [appInfo, setAppInfo] = useState(() => loadFromStorage('fb_appInfo', {
        appName: "FIT BHARAT",
        version: "1.0.0",
        tagline: "Empowering a Healthier Nation",
        description: "Fit Bharat is a comprehensive health management platform designed to connect patients with healthcare providers seamlessly. Our mission is to digitize health records and make healthcare accessible to everyone.",
        contactEmail: "support@fitbharat.com",
        features: [
            "Real-time Health Monitoring",
            "Doctor Appointment Scheduling",
            "Diet & Workout Plans",
            "Secure Medical Records"
        ]
    }));

    const [doctorProfile, setDoctorProfile] = useState(() => loadFromStorage('fb_doctorProfile', {
        name: "Dr. Lalit Makhija",
        title: "Senior Physiotherapist & Fitness Expert",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&auto=format&fit=crop&q=60",
        experience: "15+ Years",
        specialty: "Orthopedic Rehabilitation",
        bio: "Dr. Lalit Makhija is a renowned specialist in physiotherapy with over a decade of experience in treating sports injuries and chronic pain. He is dedicated to improving patient mobility and quality of life through advanced therapeutic techniques.",
        education: [
            "M.P.T (Master of Physiotherapy)",
            "B.P.T (Bachelor of Physiotherapy)",
            "Certified Manual Therapist"
        ],
        socials: {
            linkedin: "https://linkedin.com/in/drlalitmakhija",
            twitter: "@drlalit"
        }
    }));

    // Master Task Library (Templates)
    const [masterTaskLibrary, setMasterTaskLibrary] = useState(() => loadFromStorage('fb_masterTaskLibrary', {
        Physical: {
            'Morning Routine': [
                { id: 1, title: 'Drink 500ml Water', duration: '5 mins', frequency: 'Daily' },
                { id: 2, title: 'Sun Salutation (Surya Namaskar)', duration: '10 mins', frequency: 'Daily' }
            ],
            'Workouts': [
                { id: 3, title: 'Brisk Walk', duration: '30 mins', frequency: 'Daily' },
                { id: 4, title: 'HIIT Session', duration: '20 mins', frequency: '3x/Week' }
            ]
        },
        Mental: {
            'Mindfulness': [
                { id: 5, title: 'Deep Breathing', duration: '5 mins', frequency: 'Daily' },
                { id: 6, title: 'Meditation', duration: '15 mins', frequency: 'Daily' }
            ],
            'Learning': [
                { id: 7, title: 'Read a Book', duration: '20 mins', frequency: 'Daily' },
                { id: 8, title: 'Solve a Puzzle', duration: '15 mins', frequency: 'Weekly' }
            ]
        },
        Social: {
            'Connection': [
                { id: 9, title: 'Call a Family Member', duration: '15 mins', frequency: 'Weekly' },
                { id: 10, title: 'Community Service', duration: '1 hour', frequency: 'Monthly' }
            ]
        },
        Spiritual: {
            'Practice': [
                { id: 11, title: 'Prayer / Gratitude', duration: '10 mins', frequency: 'Daily' },
                { id: 12, title: 'Nature Walk', duration: '30 mins', frequency: 'Weekly' }
            ]
        }
    }));

    // Persist to LocalStorage whenever state changes
    useEffect(() => localStorage.setItem('fb_workouts', JSON.stringify(workouts)), [workouts]);
    useEffect(() => localStorage.setItem('fb_dietPlans', JSON.stringify(dietPlans)), [dietPlans]);
    useEffect(() => localStorage.setItem('fb_users', JSON.stringify(users)), [users]);
    useEffect(() => localStorage.setItem('fb_tasks', JSON.stringify(tasks)), [tasks]);
    useEffect(() => localStorage.setItem('fb_healthRecords', JSON.stringify(healthRecords)), [healthRecords]);
    useEffect(() => localStorage.setItem('fb_checkups', JSON.stringify(checkups)), [checkups]);
    useEffect(() => localStorage.setItem('fb_healthTips', JSON.stringify(healthTips)), [healthTips]);
    useEffect(() => localStorage.setItem('fb_checkupGuidelines', JSON.stringify(checkupGuidelines)), [checkupGuidelines]);
    useEffect(() => localStorage.setItem('fb_appInfo', JSON.stringify(appInfo)), [appInfo]);
    useEffect(() => localStorage.setItem('fb_doctorProfile', JSON.stringify(doctorProfile)), [doctorProfile]);
    useEffect(() => localStorage.setItem('fb_masterTaskLibrary', JSON.stringify(masterTaskLibrary)), [masterTaskLibrary]);


    const addWorkout = (workout) => {
        setWorkouts(prev => [...prev, workout]);
    };

    const deleteWorkout = (id) => {
        setWorkouts(prev => prev.filter(w => w.id !== id));
    };

    const updateWorkout = (updatedWorkout) => {
        setWorkouts(prev => prev.map(w => w.id === updatedWorkout.id ? updatedWorkout : w));
    }

    const addDietPlan = (plan) => {
        setDietPlans(prev => [...prev, plan]);
    };

    const deleteDietPlan = (id) => {
        setDietPlans(prev => prev.filter(p => p.id !== id));
    };

    const updateDietPlan = (updatedPlan) => {
        setDietPlans(prev => prev.map(d => d.id === updatedPlan.id ? updatedPlan : d));
    }

    const addUser = (user) => {
        setUsers(prev => [...prev, user]);
    };

    const deleteUser = (id) => {
        setUsers(prev => prev.filter(u => u.id !== id));
    };

    const updateUser = (updatedUser) => {
        setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    }

    // Tasks CRUD
    const addTask = (task) => setTasks(prev => [task, ...prev]);
    const deleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id));
    const updateTask = (updatedTask) => setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));

    // Health Records CRUD
    const addHealthRecord = (record) => setHealthRecords(prev => [record, ...prev]);
    const deleteHealthRecord = (id) => setHealthRecords(prev => prev.filter(r => r.id !== id));
    const updateHealthRecord = (updatedRecord) => setHealthRecords(prev => prev.map(r => r.id === updatedRecord.id ? updatedRecord : r));

    // Checkups CRUD
    const addCheckup = (checkup) => setCheckups(prev => [checkup, ...prev]);
    const deleteCheckup = (id) => setCheckups(prev => prev.filter(c => c.id !== id));
    const updateCheckup = (updatedCheckup) => setCheckups(prev => prev.map(c => c.id === updatedCheckup.id ? updatedCheckup : c));

    // Health Tips CRUD
    const addHealthTip = (tip) => setHealthTips(prev => [tip, ...prev]);
    const deleteHealthTip = (id) => setHealthTips(prev => prev.filter(t => t.id !== id));
    const updateHealthTip = (updatedTip) => setHealthTips(prev => prev.map(t => t.id === updatedTip.id ? updatedTip : t));

    // App & Doctor Profile Update
    const updateAppInfo = (info) => setAppInfo(info);
    const updateDoctorProfile = (profile) => setDoctorProfile(profile);

    // Update Guidelines (Generic Setter for now, can be more specific if needed)
    const updateCheckupGuidelines = (newGuidelines) => setCheckupGuidelines(newGuidelines);

    const addToMasterLibrary = (pillar, category, task) => {
        const updatedLibrary = { ...masterTaskLibrary };
        if (!updatedLibrary[pillar]) updatedLibrary[pillar] = {};
        if (!updatedLibrary[pillar][category]) updatedLibrary[pillar][category] = [];

        // Duplicate Check
        const exists = updatedLibrary[pillar][category].some(t =>
            t.title.toLowerCase() === task.title.toLowerCase()
        );

        if (exists) {
            return false; // Indicate failure due to duplicate
        }

        updatedLibrary[pillar][category].push(task);
        setMasterTaskLibrary(updatedLibrary);
        return true; // Indicate success
    };

    const updateMasterTask = (pillar, category, updatedTask) => {
        const updatedLibrary = { ...masterTaskLibrary };
        if (updatedLibrary[pillar] && updatedLibrary[pillar][category]) {
            updatedLibrary[pillar][category] = updatedLibrary[pillar][category].map(t =>
                t.id === updatedTask.id ? updatedTask : t
            );
            setMasterTaskLibrary(updatedLibrary);
        }
    };

    const deleteFromMasterLibrary = (pillar, category, taskId) => {
        const updatedLibrary = { ...masterTaskLibrary };
        if (updatedLibrary[pillar] && updatedLibrary[pillar][category]) {
            updatedLibrary[pillar][category] = updatedLibrary[pillar][category].filter(t => t.id !== taskId);

            // Clean up empty categories if needed, but keeping it simple for now
            if (updatedLibrary[pillar][category].length === 0) {
                // Optional: delete updatedLibrary[pillar][category];
            }

            setMasterTaskLibrary(updatedLibrary);
        }
    };

    const value = {
        workouts, setWorkouts, addWorkout, deleteWorkout, updateWorkout,
        dietPlans, setDietPlans, addDietPlan, deleteDietPlan, updateDietPlan,
        users, addUser, deleteUser, updateUser,
        tasks, addTask, deleteTask, updateTask,
        healthRecords, addHealthRecord, deleteHealthRecord, updateHealthRecord,
        checkups, addCheckup, deleteCheckup, updateCheckup,
        healthTips, addHealthTip, deleteHealthTip, updateHealthTip,
        appInfo, updateAppInfo,
        doctorProfile, updateDoctorProfile,
        masterTaskLibrary, addToMasterLibrary, updateMasterTask, deleteFromMasterLibrary,
        checkupGuidelines, updateCheckupGuidelines // Exporting guidelines
    };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
};
