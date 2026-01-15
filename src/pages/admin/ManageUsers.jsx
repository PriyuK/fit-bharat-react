import { useState, useMemo } from 'react';
import { Row, Col, Button, Form, InputGroup, Modal, Badge, Tab, Nav } from 'react-bootstrap';
import AdminLayout from './AdminLayout';
import { useData } from '../../context/DataContext';

const ManageUsers = () => {
    const { users, addUser, updateUser, deleteUser, tasks, checkups } = useData();

    // State
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ id: null, name: '', email: '', plan: 'Free', status: 'Active' });
    const [activeTab, setActiveTab] = useState('overview');

    // Derived Data
    const filteredUsers = useMemo(() => {
        return users.filter(user =>
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [users, searchTerm]);

    const selectedUser = useMemo(() => {
        return users.find(u => u.id === selectedUserId);
    }, [users, selectedUserId]);

    // Handlers
    const handleShowAdd = () => {
        setFormData({ id: null, name: '', email: '', plan: 'Free', status: 'Active' });
        setIsEditing(false);
        setShowModal(true);
    };

    const handleShowEdit = (user) => {
        setFormData(user);
        setIsEditing(true);
        setShowModal(true);
    };

    const handleSaveUser = () => {
        if (isEditing) {
            updateUser(formData);
        } else {
            const id = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
            const joinDate = new Date().toISOString().split('T')[0];
            addUser({ ...formData, id, joinDate });
            if (!selectedUserId) setSelectedUserId(id); // Auto-select new user
        }
        setShowModal(false);
    };

    const handleDelete = (id, name) => {
        if (window.confirm(`Are you sure you want to delete ${name}?`)) {
            deleteUser(id);
            if (selectedUserId === id) setSelectedUserId(null);
        }
    };

    // Helper functions for stats/colors
    const getPlanColor = (plan) => {
        switch (plan) {
            case 'Premium': return 'warning';
            case 'Pro': return 'info';
            default: return 'secondary';
        }
    };

    const calculateStats = (userId) => {
        const userTasks = tasks.filter(t => t.patientId === userId);
        const userCheckups = checkups.filter(c => c.patientId === userId);

        const completedTasks = userTasks.filter(t => t.status === 'Completed').length;
        const completedCheckups = userCheckups.filter(c => c.status === 'Completed').length;

        const taskPercent = userTasks.length > 0 ? (completedTasks / userTasks.length) * 100 : 0;
        const checkupPercent = userCheckups.length > 0 ? (completedCheckups / userCheckups.length) * 100 : 0;

        let wellnessScore = 70;
        if (userTasks.length > 0 || userCheckups.length > 0) {
            wellnessScore = Math.round((taskPercent * 0.6) + (checkupPercent * 0.4));
        }

        return {
            wellnessScore,
            taskStats: { total: userTasks.length, completed: completedTasks, percent: taskPercent },
            checkupStats: { total: userCheckups.length, completed: completedCheckups, percent: checkupPercent }
        };
    };

    const getWellnessColor = (score) => {
        if (score >= 80) return '#00d2ff';
        if (score >= 60) return '#34e89e';
        if (score >= 40) return '#f7971e';
        return '#ff4b2b';
    };

    return (
        <AdminLayout>
            <style>
                {`
                .user-list-item {
                    transition: all 0.2s ease;
                    border-left: 4px solid transparent;
                    background: rgba(255, 255, 255, 0.02);
                }
                .user-list-item:hover, .user-list-item.active {
                    background: rgba(255, 255, 255, 0.08);
                }
                .user-list-item.active {
                    border-left-color: var(--bs-primary);
                    background: linear-gradient(90deg, rgba(13, 110, 253, 0.15) 0%, rgba(13, 110, 253, 0) 100%);
                }
                .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: rgba(0,0,0,0.1); }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 10px; }
                
                .glass-panel {
                    background: rgba(20, 20, 30, 0.6);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255,255,255,0.08);
                }
                .tab-custom .nav-link {
                    color: rgba(255,255,255,0.5);
                    border: none;
                    border-bottom: 2px solid transparent;
                    padding: 1rem 1.5rem;
                    transition: all 0.3s;
                }
                .tab-custom .nav-link:hover { color: rgba(255,255,255,0.8); }
                .tab-custom .nav-link.active {
                    color: #fff;
                    border-bottom-color: var(--bs-primary);
                    background: transparent;
                }
                `}
            </style>

            <div className="d-flex h-100 overflow-hidden">
                {/* LEFT COLUMN: User Directory */}
                <div className="d-flex flex-column h-100 border-end border-secondary border-opacity-25 bg-dark bg-opacity-25" style={{ minWidth: '350px', width: '30%' }}>

                    {/* Header */}
                    <div className="p-4 border-bottom border-secondary border-opacity-25">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h4 className="fw-bold text-light mb-0" style={{ fontFamily: '"Outfit", sans-serif' }}>Directory</h4>
                            <Badge bg="primary" className="rounded-pill px-3 py-2 cursor-pointer shadow-sm group-hover-action" onClick={handleShowAdd}>
                                <i className="bi bi-plus-lg me-1"></i> New
                            </Badge>
                        </div>
                        <InputGroup className="glass-card rounded-pill overflow-hidden border-secondary border-opacity-25 shadow-sm">
                            <InputGroup.Text className="bg-transparent border-0 text-secondary ps-3">
                                <i className="bi bi-search"></i>
                            </InputGroup.Text>
                            <Form.Control
                                type="text"
                                placeholder="Search members..."
                                className="bg-transparent border-0 text-white shadow-none placeholder-secondary-opacity"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </InputGroup>
                    </div>

                    {/* List */}
                    <div className="flex-grow-1 overflow-auto custom-scrollbar p-2">
                        {filteredUsers.length > 0 ? (
                            filteredUsers.map(user => {
                                const stats = calculateStats(user.id);
                                return (
                                    <div
                                        key={user.id}
                                        onClick={() => setSelectedUserId(user.id)}
                                        className={`user-list-item p-3 mb-2 rounded-3 cursor-pointer d-flex align-items-center gap-3 ${selectedUserId === user.id ? 'active' : ''}`}
                                    >
                                        <div className="position-relative">
                                            <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white shadow-sm"
                                                style={{ width: 48, height: 48, background: 'linear-gradient(135deg, #1e293b, #0f172a)', border: '1px solid rgba(255,255,255,0.1)' }}>
                                                {user.name.charAt(0)}
                                            </div>
                                            <div className={`position-absolute bottom-0 end-0 p-1 rounded-circle border border-dark bg-${user.status === 'Active' ? 'success' : 'danger'}`}
                                                style={{ width: 12, height: 12 }}></div>
                                        </div>
                                        <div className="flex-grow-1 overflow-hidden">
                                            <div className="d-flex justify-content-between align-items-baseline">
                                                <h6 className="mb-0 text-light fw-bold text-truncate">{user.name}</h6>
                                                <small className="fw-bold" style={{ color: getWellnessColor(stats.wellnessScore), fontSize: '0.75rem' }}>
                                                    {stats.wellnessScore}%
                                                </small>
                                            </div>
                                            <div className="d-flex justify-content-between align-items-center mt-1">
                                                <small className="text-secondary text-truncate opacity-75">{user.email}</small>
                                                <Badge bg="transparent" className={`border border-${getPlanColor(user.plan)} text-${getPlanColor(user.plan)} x-small py-0 px-1`}>
                                                    {user.plan}
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="text-center py-5 text-secondary opacity-50">
                                <i className="bi bi-search fs-3 mb-2 d-block"></i>
                                <small>No members found</small>
                            </div>
                        )}
                    </div>
                </div>

                {/* RIGHT COLUMN: Detailed Profile */}
                <div className="flex-grow-1 h-100 overflow-hidden d-flex flex-column position-relative">
                    {selectedUser ? (
                        <>
                            {/* Profile Header */}
                            <div className="p-4 p-lg-5 pb-3 bg-gradient-dark-blue border-bottom border-secondary border-opacity-25"
                                style={{ background: 'linear-gradient(to bottom, rgba(13, 110, 253, 0.05), transparent)' }}>
                                <div className="d-flex justify-content-between align-items-start">
                                    <div className="d-flex gap-4 align-items-center">
                                        <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white shadow-lg"
                                            style={{ width: 80, height: 80, fontSize: '2rem', background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)', border: '4px solid rgba(255,255,255,0.1)' }}>
                                            {selectedUser.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="d-flex align-items-center gap-3 mb-1">
                                                <h2 className="mb-0 fw-bold text-white" style={{ fontFamily: '"Outfit", sans-serif' }}>{selectedUser.name}</h2>
                                                <Badge bg={selectedUser.status === 'Active' ? 'success' : 'danger'} className="rounded-pill px-3 py-1 fw-normal border border-white border-opacity-25 shadow-sm">
                                                    {selectedUser.status}
                                                </Badge>
                                            </div>
                                            <p className="text-secondary mb-2"><i className="bi bi-envelope me-2"></i>{selectedUser.email}</p>
                                            <div className="d-flex gap-2">
                                                <small className="text-secondary opacity-75 bg-white bg-opacity-10 px-2 py-1 rounded">Joined: {selectedUser.joinDate}</small>
                                                <small className="text-secondary opacity-75 bg-white bg-opacity-10 px-2 py-1 rounded">ID: #{selectedUser.id}</small>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <Button variant="outline-light py-2 px-3 border-opacity-25 bg-dark bg-opacity-25" size="sm" onClick={() => handleShowEdit(selectedUser)}>
                                            <i className="bi bi-pencil me-2"></i>Edit
                                        </Button>
                                        <Button variant="outline-danger py-2 px-3 border-opacity-25 bg-dark bg-opacity-25" size="sm" onClick={() => handleDelete(selectedUser.id, selectedUser.name)}>
                                            <i className="bi bi-trash"></i>
                                        </Button>
                                    </div>
                                </div>

                                {/* Quick Stats Row */}
                                <Row className="mt-5 g-3">
                                    <Col md={4}>
                                        <div className="glass-panel p-3 rounded-3 d-flex align-items-center justify-content-between h-100">
                                            <div>
                                                <div className="text-secondary x-small text-uppercase fw-bold letter-spacing-1 mb-1">Current Plan</div>
                                                <h5 className={`mb-0 fw-bold text-${getPlanColor(selectedUser.plan)}`}>{selectedUser.plan} Membership</h5>
                                            </div>
                                            <i className="bi bi-credit-card-2-front fs-3 opacity-50 text-light"></i>
                                        </div>
                                    </Col>
                                    <Col md={4}>
                                        <div className="glass-panel p-3 rounded-3 d-flex align-items-center justify-content-between h-100">
                                            <div>
                                                <div className="text-secondary x-small text-uppercase fw-bold letter-spacing-1 mb-1">Wellness Score</div>
                                                <h5 className="mb-0 fw-bold" style={{ color: getWellnessColor(calculateStats(selectedUser.id).wellnessScore) }}>
                                                    {calculateStats(selectedUser.id).wellnessScore}/100
                                                </h5>
                                            </div>
                                            <div style={{ width: 40, height: 40, borderRadius: '50%', background: getWellnessColor(calculateStats(selectedUser.id).wellnessScore), opacity: 0.2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <i className="bi bi-heart-pulse-fill" style={{ color: getWellnessColor(calculateStats(selectedUser.id).wellnessScore), opacity: 1, filter: 'brightness(2)' }}></i>
                                            </div>
                                        </div>
                                    </Col>
                                    <Col md={4}>
                                        <div className="glass-panel p-3 rounded-3 d-flex align-items-center justify-content-between h-100">
                                            <div>
                                                <div className="text-secondary x-small text-uppercase fw-bold letter-spacing-1 mb-1">Tasks Completed</div>
                                                <h5 className="mb-0 fw-bold text-light">
                                                    {calculateStats(selectedUser.id).taskStats.completed} <span className="text-secondary fs-6 fw-normal">/ {calculateStats(selectedUser.id).taskStats.total}</span>
                                                </h5>
                                            </div>
                                            <i className="bi bi-check-circle fs-3 opacity-50 text-light"></i>
                                        </div>
                                    </Col>
                                </Row>
                            </div>

                            {/* Tabs Navigation */}
                            <div className="border-bottom border-secondary border-opacity-25 px-4 bg-dark bg-opacity-10 backdrop-blur">
                                <Nav className="tab-custom">
                                    <Nav.Item>
                                        <Nav.Link active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} className="cursor-pointer">Overview</Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item>
                                        <Nav.Link active={activeTab === 'activity'} onClick={() => setActiveTab('activity')} className="cursor-pointer">Activity & Labs</Nav.Link>
                                    </Nav.Item>
                                </Nav>
                            </div>

                            {/* Tab Content */}
                            <div className="flex-grow-1 overflow-auto custom-scrollbar p-4 p-md-5 bg-dark bg-opacity-10">
                                {activeTab === 'overview' && (
                                    <div className="animate-fade-in">
                                        <h5 className="text-light fw-bold mb-4 font-outfit">Performance metrics</h5>
                                        <Row className="g-4">
                                            <Col md={6}>
                                                <div className="glass-panel p-4 rounded-4 h-100">
                                                    <h6 className="text-secondary text-uppercase x-small fw-bold mb-4">Daily Tasks</h6>
                                                    <div className="d-flex align-items-end justify-content-between mb-2">
                                                        <span className="display-4 fw-bold text-white">{Math.round(calculateStats(selectedUser.id).taskStats.percent)}%</span>
                                                        <span className="text-success mb-2"><i className="bi bi-arrow-up-right me-1"></i>On Track</span>
                                                    </div>
                                                    <div className="progress bg-secondary bg-opacity-10 text-white" style={{ height: '6px' }}>
                                                        <div className="progress-bar bg-gradient-info" style={{ width: `${calculateStats(selectedUser.id).taskStats.percent}%` }}></div>
                                                    </div>
                                                    <div className="mt-3 text-secondary small">
                                                        {calculateStats(selectedUser.id).taskStats.completed} tasks completed out of {calculateStats(selectedUser.id).taskStats.total} assigned.
                                                    </div>
                                                </div>
                                            </Col>
                                            <Col md={6}>
                                                <div className="glass-panel p-4 rounded-4 h-100">
                                                    <h6 className="text-secondary text-uppercase x-small fw-bold mb-4">Routine Checkups</h6>
                                                    <div className="d-flex align-items-end justify-content-between mb-2">
                                                        <span className="display-4 fw-bold text-white">{Math.round(calculateStats(selectedUser.id).checkupStats.percent)}%</span>
                                                        <span className="text-white mb-2 opacity-50"><i className="bi bi-calendar-check me-1"></i>Schedule</span>
                                                    </div>
                                                    <div className="progress bg-secondary bg-opacity-10 text-white" style={{ height: '6px' }}>
                                                        <div className="progress-bar bg-gradient-success" style={{ width: `${calculateStats(selectedUser.id).checkupStats.percent}%` }}></div>
                                                    </div>
                                                    <div className="mt-3 text-secondary small">
                                                        {calculateStats(selectedUser.id).checkupStats.completed} checkups completed out of {calculateStats(selectedUser.id).checkupStats.total} scheduled.
                                                    </div>
                                                </div>
                                            </Col>
                                        </Row>
                                    </div>
                                )}

                                {activeTab === 'activity' && (
                                    <div className="animate-fade-in">
                                        <h5 className="text-light fw-bold mb-4 font-outfit">Recent History</h5>
                                        <div className="glass-panel rounded-4 overflow-hidden">
                                            <div className="table-responsive">
                                                <table className="table table-dark table-hover mb-0 bg-transparent">
                                                    <thead>
                                                        <tr>
                                                            <th className="bg-transparent text-secondary x-small text-uppercase fw-bold p-3 border-bottom border-secondary border-opacity-25">Event</th>
                                                            <th className="bg-transparent text-secondary x-small text-uppercase fw-bold p-3 border-bottom border-secondary border-opacity-25">Date</th>
                                                            <th className="bg-transparent text-secondary x-small text-uppercase fw-bold p-3 border-bottom border-secondary border-opacity-25">Type</th>
                                                            <th className="bg-transparent text-secondary x-small text-uppercase fw-bold p-3 border-bottom border-secondary border-opacity-25 text-end">Status</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {[...tasks.filter(t => t.patientId === selectedUser.id),
                                                        ...checkups.filter(c => c.patientId === selectedUser.id)]
                                                            .sort((a, b) => new Date(b.date || b.assignedDate) - new Date(a.date || a.assignedDate))
                                                            .map((item, idx) => (
                                                                <tr key={idx}>
                                                                    <td className="p-3 bg-transparent border-secondary border-opacity-10">
                                                                        <div className="fw-bold text-light">{item.task || item.type}</div>
                                                                    </td>
                                                                    <td className="p-3 bg-transparent border-secondary border-opacity-10 text-secondary small">
                                                                        {item.assignedDate || item.date}
                                                                    </td>
                                                                    <td className="p-3 bg-transparent border-secondary border-opacity-10">
                                                                        <Badge bg="dark" className="border border-secondary border-opacity-25 fw-normal text-secondary bg-opacity-50">{item.group || 'Checkup'}</Badge>
                                                                    </td>
                                                                    <td className="p-3 bg-transparent border-secondary border-opacity-10 text-end">
                                                                        <Badge bg={item.status === 'Completed' ? 'success' : 'warning'} className="bg-opacity-75">{item.status}</Badge>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        {tasks.filter(t => t.patientId === selectedUser.id).length === 0 && checkups.filter(c => c.patientId === selectedUser.id).length === 0 && (
                                                            <tr>
                                                                <td colSpan="4" className="text-center py-5 text-secondary opacity-50">No activity found for this user.</td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="d-flex flex-column align-items-center justify-content-center h-100 text-center p-5 opacity-50">
                            <div className="rounded-circle bg-secondary bg-opacity-10 p-5 mb-4 border border-secondary border-opacity-25">
                                <i className="bi bi-person-lines-fill display-1 text-secondary"></i>
                            </div>
                            <h3 className="fw-bold text-light mb-2 font-outfit">Select a Member</h3>
                            <p className="text-secondary" style={{ maxWidth: '350px' }}>
                                Choose a member from the directory list to view their detailed profile, statistics, and health logs.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Edit/Add Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)} centered dialogClassName="glass-modal">
                <div className="glass-card border-secondary border-opacity-25 text-light">
                    <Modal.Header closeButton closeVariant="white" className="border-bottom border-secondary border-opacity-25 bg-dark bg-opacity-50">
                        <Modal.Title className="fw-bold font-outfit">{isEditing ? 'Edit Profile' : 'New Member'}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body className="p-4">
                        <Form onSubmit={(e) => { e.preventDefault(); handleSaveUser(); }}>
                            <Form.Group className="mb-3">
                                <Form.Label className="text-secondary x-small text-uppercase fw-bold letter-spacing-1">Full Name</Form.Label>
                                <Form.Control required type="text" placeholder="Enter name" className="glass-input text-white border-secondary border-opacity-50 py-2" style={{ backgroundColor: 'rgba(0,0,0,0.2)' }} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label className="text-secondary x-small text-uppercase fw-bold letter-spacing-1">Email Address</Form.Label>
                                <Form.Control required type="email" placeholder="Enter email" className="glass-input text-white border-secondary border-opacity-50 py-2" style={{ backgroundColor: 'rgba(0,0,0,0.2)' }} value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                            </Form.Group>
                            <Row>
                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label className="text-secondary x-small text-uppercase fw-bold letter-spacing-1">Plan</Form.Label>
                                        <Form.Select className="glass-input text-white border-secondary border-opacity-50 py-2" style={{ backgroundColor: 'rgba(0,0,0,0.2)' }} value={formData.plan} onChange={(e) => setFormData({ ...formData, plan: e.target.value })}>
                                            <option value="Free" className="bg-dark">Free</option>
                                            <option value="Pro" className="bg-dark">Pro</option>
                                            <option value="Premium" className="bg-dark">Premium</option>
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label className="text-secondary x-small text-uppercase fw-bold letter-spacing-1">Status</Form.Label>
                                        <Form.Select className="glass-input text-white border-secondary border-opacity-50 py-2" style={{ backgroundColor: 'rgba(0,0,0,0.2)' }} value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                                            <option value="Active" className="bg-dark">Active</option>
                                            <option value="Inactive" className="bg-dark">Inactive</option>
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                            </Row>
                        </Form>
                    </Modal.Body>
                    <Modal.Footer className="border-top border-secondary border-opacity-25 p-3 bg-dark bg-opacity-50">
                        <Button variant="link" className="text-secondary text-decoration-none" onClick={() => setShowModal(false)}>Cancel</Button>
                        <Button variant="primary" className="btn-primary-custom px-4 fw-bold rounded-pill" onClick={handleSaveUser}>{isEditing ? 'Save Changes' : 'Create Account'}</Button>
                    </Modal.Footer>
                </div>
            </Modal>
        </AdminLayout>
    );
};

export default ManageUsers;
