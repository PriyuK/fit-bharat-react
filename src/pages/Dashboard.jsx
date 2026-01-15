import { useState, useMemo, useEffect } from 'react';
import { Container, Row, Col, Card, Button, ProgressBar, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import './Dashboard.css';

const Dashboard = () => {
    const { user: authUser, logout } = useAuth();
    const { tasks, checkups, healthRecords, healthTips, workouts, users } = useData();
    const navigate = useNavigate();

    // Local state for interacting (persist in localStorage)
    const [waterGlasses, setWaterGlasses] = useState(() => {
        const saved = localStorage.getItem('fb_hydration');
        if (saved) {
            try {
                const { count, date } = JSON.parse(saved);
                const today = new Date().toDateString();
                if (date === today) {
                    return count;
                }
            } catch (e) {
                console.error("Error parsing hydration data", e);
            }
        }
        return 0;
    });

    // Save to local storage whenever it changes
    useEffect(() => {
        const today = new Date().toDateString();
        localStorage.setItem('fb_hydration', JSON.stringify({ count: waterGlasses, date: today }));
    }, [waterGlasses]);

    // Check for midnight reset (poll every minute)
    useEffect(() => {
        const checkForReset = () => {
            const saved = localStorage.getItem('fb_hydration');
            if (saved) {
                const { date } = JSON.parse(saved);
                const today = new Date().toDateString();
                // If the stored date is different from today, reset count
                if (date !== today) {
                    setWaterGlasses(0);
                }
            }
        };

        // Check immediately on mount in case day changed while tab was closed but not refreshed
        checkForReset();

        const interval = setInterval(checkForReset, 60000); // Check every minute
        return () => clearInterval(interval);
    }, []);

    // Get Full User Data (including age/gender/height which might not be in authUser)
    const currentUser = useMemo(() => {
        if (!authUser || !users) return authUser;
        return users.find(u => u.id === authUser.id) || authUser;
    }, [authUser, users]);

    // --- Data Processing ---

    // 1. Tasks for today
    const myTasks = useMemo(() => {
        if (!authUser) return [];
        return tasks.filter(t => t.patientId === authUser.id);
    }, [tasks, authUser]);

    const completedTasksCount = myTasks.filter(t => t.status === 'Completed').length;
    const taskProgress = myTasks.length > 0 ? (completedTasksCount / myTasks.length) * 100 : 0;

    // 2. Upcoming Checkups
    const nextCheckup = useMemo(() => {
        if (!authUser) return null;
        const upcoming = checkups
            .filter(c => c.patientId === authUser.id && c.status === 'Scheduled')
            .sort((a, b) => new Date(a.date) - new Date(b.date));
        return upcoming.length > 0 ? upcoming[0] : null;
    }, [checkups, authUser]);

    // 3. Latest Vitals & BMI Logic
    const latestVitals = useMemo(() => {
        if (!authUser) return { weight: 'N/A', bmi: 'N/A', bmiStatus: null, bmiColor: 'secondary' };
        const userRecords = healthRecords.filter(r => r.patientId === authUser.id);

        const weightRec = userRecords
            .filter(r => r.type.includes('Weight'))
            .sort((a, b) => new Date(b.date) - new Date(a.date))[0];

        const bmiRec = userRecords
            .filter(r => r.type.includes('BMI'))
            .sort((a, b) => new Date(b.date) - new Date(a.date))[0];

        // Advanced BMI Calculation/Interpretation
        let bmiVal = null;
        if (bmiRec) {
            bmiVal = parseFloat(bmiRec.value);
        } else if (weightRec && currentUser?.height) {
            // Calculate if not present but we have weight & height
            const w = parseFloat(weightRec.value);
            const h = parseFloat(currentUser.height) / 100; // cm to m
            if (!isNaN(w) && !isNaN(h) && h > 0) {
                bmiVal = (w / (h * h)).toFixed(1);
            }
        }

        let bmiStatus = 'Unknown';
        let bmiColor = 'secondary';

        if (bmiVal) {
            const age = currentUser?.age || 30; // Default if missing
            const isChild = age < 18;
            const isSenior = age > 65;

            if (isChild) {
                // Simplified logic for children (usually need percentiles)
                if (bmiVal < 14) { bmiStatus = 'Underweight'; bmiColor = 'warning'; }
                else if (bmiVal > 25) { bmiStatus = 'Overweight'; bmiColor = 'danger'; }
                else { bmiStatus = 'Healthy (Child)'; bmiColor = 'success'; }
            } else {
                if (bmiVal < 18.5) { bmiStatus = 'Underweight'; bmiColor = 'warning'; }
                else if (bmiVal < 25) { bmiStatus = 'Healthy'; bmiColor = 'success'; }
                else if (bmiVal < 30) {
                    // Senior nuance: slightly higher BMI is often acceptable
                    if (isSenior && bmiVal <= 27) { bmiStatus = 'Normal (Senior)'; bmiColor = 'success'; }
                    else { bmiStatus = 'Overweight'; bmiColor = 'warning'; }
                }
                else { bmiStatus = 'Obese'; bmiColor = 'danger'; }
            }
        }

        return {
            weight: weightRec ? `${weightRec.value} ${weightRec.unit}` : '--',
            bmi: bmiVal || '--',
            bmiStatus,
            bmiColor
        };
    }, [healthRecords, authUser, currentUser]);

    // 4. Daily Tip
    const todayTip = useMemo(() => {
        if (!healthTips || healthTips.length === 0) return { title: "Stay Hydrated", content: "Drink water regularly." };
        // Simple distinct tip based on day of month to rotate
        const dayOfMonth = new Date().getDate();
        return healthTips[dayOfMonth % healthTips.length];
    }, [healthTips]);

    // 5. Greeting
    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '80px', background: 'transparent' }}>
            <Container>
                {/* --- Header Section --- */}
                <div className="d-flex justify-content-between align-items-end mb-5 animate-fade-in-up">
                    <div>
                        <h4 className="text-secondary text-uppercase letter-spacing-1 small fw-bold mb-2">My Health Dashboard</h4>
                        <h1 className="display-4 fw-bold text-gradient font-outfit">
                            {getGreeting()}, <span className="text-white">{authUser?.name?.split(' ')[0] || 'Member'}</span>
                        </h1>
                        <p className="text-secondary opacity-75 mb-0" style={{ maxWidth: '500px' }}>
                            track your progress, manage your tasks, and stay on top of your health goals today.
                        </p>
                    </div>
                    <div className="text-end d-none d-md-block">
                        <div className="glass-card px-4 py-2 rounded-pill border-secondary border-opacity-25 d-inline-flex align-items-center gap-3">
                            <span className="text-light fw-bold">
                                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                            </span>
                            <div className="vr bg-secondary opacity-50"></div>
                            <Button variant="link" size="sm" onClick={logout} className="text-danger text-decoration-none fw-bold p-0">
                                Sign Out <i className="bi bi-box-arrow-right ms-1"></i>
                            </Button>
                        </div>
                    </div>
                </div>

                {/* --- Quick Stats Grid --- */}
                <Row className="g-4 mb-5 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                    <Col md={3} sm={6}>
                        <div className="glass-card p-4 rounded-4 h-100 position-relative overflow-hidden group-hover-scale">
                            <div className="position-absolute top-0 end-0 p-3 opacity-10">
                                <i className="bi bi-activity display-1 text-primary"></i>
                            </div>
                            <div className="d-flex flex-column h-100 position-relative z-1">
                                <div className="mb-auto">
                                    <div className="text-secondary x-small text-uppercase fw-bold letter-spacing-1 mb-1">Daily Tasks</div>
                                    <h2 className="text-white fw-bold mb-0">{completedTasksCount}/{myTasks.length}</h2>
                                </div>
                                <div className="mt-3">
                                    <ProgressBar now={taskProgress} variant="primary" style={{ height: '4px', backgroundColor: 'rgba(255,255,255,0.1)' }} />
                                    <small className="text-secondary mt-2 d-block">{Math.round(taskProgress)}% Completed</small>
                                </div>
                            </div>
                        </div>
                    </Col>

                    <Col md={3} sm={6}>
                        <div className="glass-card p-4 rounded-4 h-100 position-relative overflow-hidden group-hover-scale">
                            <div className="position-absolute top-0 end-0 p-3 opacity-10">
                                <i className="bi bi-droplet-fill display-1 text-info"></i>
                            </div>
                            <div className="d-flex flex-column h-100 position-relative z-1">
                                <div className="mb-auto">
                                    <div className="text-secondary x-small text-uppercase fw-bold letter-spacing-1 mb-1">Hydration</div>
                                    <h2 className="text-white fw-bold mb-0">{waterGlasses} <span className="fs-6 fw-normal text-secondary">glasses</span></h2>
                                </div>
                                <div className="mt-3">
                                    <Button
                                        variant="outline-info"
                                        size="sm"
                                        className="rounded-pill w-100 border-opacity-25"
                                        onClick={() => setWaterGlasses(prev => prev + 1)}
                                    >
                                        <i className="bi bi-plus-lg me-1"></i> Add Water
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </Col>

                    <Col md={3} sm={6}>
                        <div className="glass-card p-4 rounded-4 h-100 position-relative overflow-hidden group-hover-scale">
                            <div className="position-absolute top-0 end-0 p-3 opacity-10">
                                <i className="bi bi-person-bounding-box display-1 text-success"></i>
                            </div>
                            <div className="d-flex flex-column h-100 position-relative z-1">
                                <div className="mb-auto">
                                    <div className="text-secondary x-small text-uppercase fw-bold letter-spacing-1 mb-1">Latest Weight</div>
                                    <h2 className="text-white fw-bold mb-0">{latestVitals.weight}</h2>
                                </div>
                                <div className="mt-3 d-flex align-items-center gap-2">
                                    {latestVitals.bmi !== '--' ? (
                                        <Badge bg={latestVitals.bmiColor} className="bg-opacity-25 text-white border border-light border-opacity-25 fw-normal">
                                            BMI: {latestVitals.bmi} • {latestVitals.bmiStatus}
                                        </Badge>
                                    ) : (
                                        <small className="text-secondary">No BMI Data</small>
                                    )}
                                </div>
                            </div>
                        </div>
                    </Col>

                    <Col md={3} sm={6}>
                        <div className="glass-card p-4 rounded-4 h-100 position-relative overflow-hidden group-hover-scale cursor-pointer" onClick={() => navigate('/diet')}>
                            <div className="position-absolute top-0 end-0 p-3 opacity-10">
                                <i className="bi bi-lightning-charge-fill display-1 text-warning"></i>
                            </div>
                            <div className="d-flex flex-column h-100 position-relative z-1">
                                <div className="mb-auto">
                                    <div className="text-secondary x-small text-uppercase fw-bold letter-spacing-1 mb-1">Diet Plan</div>
                                    <h2 className="text-white fw-bold mb-0">Active</h2>
                                </div>
                                <div className="mt-3">
                                    <small className="text-warning d-flex align-items-center gap-1 fw-bold">
                                        View Plan <i className="bi bi-arrow-right"></i>
                                    </small>
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>

                {/* --- Main Content Split --- */}
                <Row className="g-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    {/* LEFT COLUMN */}
                    <Col lg={8}>
                        {/* Upcoming Schedule */}
                        <div className="mb-4">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h5 className="text-light fw-bold font-outfit mb-0">Today's Schedule</h5>
                                <Link to="/tasks" className="text-primary text-decoration-none small fw-bold">View All</Link>
                            </div>
                            <div className="d-flex flex-column gap-3">
                                {myTasks.length > 0 ? (
                                    myTasks.slice(0, 3).map(task => (
                                        <div key={task.id} className="glass-card p-3 rounded-4 border-secondary border-opacity-10 d-flex align-items-center group-hover-action">
                                            <div className={`rounded-circle p-3 me-3 d-flex align-items-center justify-content-center ${task.status === 'Completed' ? 'bg-success bg-opacity-25 text-success' : 'bg-primary bg-opacity-10 text-primary'}`} style={{ width: 50, height: 50 }}>
                                                <i className={`bi ${task.status === 'Completed' ? 'bi-check-lg' : 'bi-circle'} fs-4`}></i>
                                            </div>
                                            <div className="flex-grow-1">
                                                <h6 className={`mb-1 fw-bold ${task.status === 'Completed' ? 'text-secondary text-decoration-line-through' : 'text-light'}`}>{task.task}</h6>
                                                <div className="d-flex gap-3 text-secondary small">
                                                    <span><i className="bi bi-tag me-1"></i>{task.group}</span>
                                                    <span><i className="bi bi-clock me-1"></i>{task.frequency}</span>
                                                </div>
                                            </div>
                                            {task.status !== 'Completed' && (
                                                <Button variant="outline-primary" size="sm" className="rounded-pill px-3 border-opacity-50 opacity-0 group-hover-visible">
                                                    Mark Done
                                                </Button>
                                            )}
                                        </div>
                                    ))
                                ) : (
                                    <div className="glass-card p-5 rounded-4 text-center text-secondary opacity-50">
                                        <i className="bi bi-calendar-check fs-1 mb-2 d-block"></i>
                                        No tasks scheduled for today.
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Next Checkup Banner */}
                        {nextCheckup && (
                            <div className="glass-card p-4 rounded-4 bg-gradient-dark-red border-danger border-opacity-25 position-relative overflow-hidden">
                                <div className="position-absolute top-0 end-0 h-100 d-flex align-items-center pe-4 opacity-25 d-none d-sm-flex">
                                    <i className="bi bi-hospital display-1 text-danger"></i>
                                </div>
                                <div className="position-relative z-1">
                                    <div className="d-flex align-items-center gap-2 mb-2">
                                        <Badge bg="danger" className="text-uppercase letter-spacing-1">Upcoming Checkup</Badge>
                                        <span className="text-secondary small fw-bold text-danger-emphasis"><i className="bi bi-clock-history me-1"></i>Due Soon</span>
                                    </div>
                                    <h3 className="text-white fw-bold mb-1">{nextCheckup.type}</h3>
                                    <p className="text-white opacity-75 mb-3" style={{ maxWidth: '400px' }}>
                                        {nextCheckup.notes || 'Please arrive 15 minutes early for your appointment.'}
                                    </p>
                                    <Button as={Link} to="/checkups" variant="danger" className="rounded-pill px-4 shadow-sm">
                                        View Details
                                    </Button>
                                </div>
                            </div>
                        )}
                    </Col>

                    {/* RIGHT COLUMN */}
                    <Col lg={4}>
                        <div className="d-flex flex-column gap-4">
                            {/* Tip of the Day */}
                            <div className="glass-card p-4 rounded-4 bg-gradient-dark-green border-success border-opacity-10">
                                <div className="d-flex align-items-center gap-2 mb-3">
                                    <i className="bi bi-stars text-warning fs-4"></i>
                                    <h6 className="text-success text-uppercase letter-spacing-1 fw-bold mb-0">Daily Insight</h6>
                                </div>
                                <figure className="mb-0">
                                    <blockquote className="blockquote text-white fs-5 fw-bold mb-3" style={{ fontStyle: 'italic' }}>
                                        "{todayTip.content.substring(0, 80)}{todayTip.content.length > 80 ? '...' : ''}"
                                    </blockquote>
                                    <figcaption className="blockquote-footer text-success opacity-75 mb-0">
                                        <cite title="Source">{todayTip.author || 'Fit Bharat'}</cite>
                                    </figcaption>
                                </figure>
                            </div>

                            {/* Quick Actions Grid */}
                            <div className="glass-card p-4 rounded-4">
                                <h6 className="text-secondary text-uppercase letter-spacing-1 fw-bold mb-3">Quick Actions</h6>
                                <div className="row g-2">
                                    <div className="col-6">
                                        <Button
                                            as={Link}
                                            to="/health-stats"
                                            variant="outline-light"
                                            className="w-100 h-100 p-3 rounded-3 border-secondary border-opacity-25 d-flex flex-column align-items-center gap-2 hover-bg-primary transition-all"
                                        >
                                            <i className="bi bi-heart-pulse fs-4 text-danger"></i>
                                            <span className="small fw-bold">Vitals</span>
                                        </Button>
                                    </div>
                                    <div className="col-6">
                                        <Button
                                            as={Link}
                                            to="/workouts"
                                            variant="outline-light"
                                            className="w-100 h-100 p-3 rounded-3 border-secondary border-opacity-25 d-flex flex-column align-items-center gap-2 hover-bg-primary transition-all"
                                        >
                                            <i className="bi bi-bicycle fs-4 text-warning"></i>
                                            <span className="small fw-bold">Workouts</span>
                                        </Button>
                                    </div>
                                    <div className="col-6">
                                        <Button
                                            as={Link}
                                            to="/diet"
                                            variant="outline-light"
                                            className="w-100 h-100 p-3 rounded-3 border-secondary border-opacity-25 d-flex flex-column align-items-center gap-2 hover-bg-primary transition-all"
                                        >
                                            <i className="bi bi-egg-fried fs-4 text-success"></i>
                                            <span className="small fw-bold">Meals</span>
                                        </Button>
                                    </div>
                                    <div className="col-6">
                                        <Button
                                            variant="outline-light"
                                            className="w-100 h-100 p-3 rounded-3 border-secondary border-opacity-25 d-flex flex-column align-items-center gap-2 hover-bg-primary transition-all"
                                            onClick={() => window.alert('Contacting support feature coming soon!')}
                                        >
                                            <i className="bi bi-headset fs-4 text-info"></i>
                                            <span className="small fw-bold">Support</span>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Dashboard;
