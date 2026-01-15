import { useState } from 'react';
import { Row, Col, Card, Form, Button, Badge, Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AdminLayout from './AdminLayout';

const AdminSettings = () => {
    const [activeTab, setActiveTab] = useState('general');
    const { logout } = useAuth();
    const navigate = useNavigate();

    // Mock State for toggles
    const [notifications, setNotifications] = useState({
        signups: true,
        orders: true,
        newsletter: false,
        alerts: true
    });

    const toggleNotification = (key) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <AdminLayout>
            <div className="d-flex flex-column h-100">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 className="text-light fw-bold fs-3" style={{ fontFamily: '"Outfit", sans-serif' }}>Platform Settings</h2>
                        <p className="text-secondary small mb-0">Manage system preferences and profile.</p>
                    </div>
                </div>

                <Row className="g-4">
                    {/* Left Sidebar for Settings Navigation */}
                    <Col lg={3}>
                        <Card className="glass-card border-0 p-3 h-100">
                            <div className="text-center mb-4 pt-3">
                                <div className="rounded-circle mx-auto d-flex align-items-center justify-content-center shadow-glow-light"
                                    style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', fontSize: '2rem', color: '#fff', fontWeight: 'bold' }}>
                                    A
                                </div>
                                <h5 className="mt-3 text-light fw-bold">Admin User</h5>
                                <Badge bg="primary" className="bg-opacity-25 text-primary border border-primary border-opacity-25 rounded-pill px-3">Super Admin</Badge>
                            </div>

                            <Nav className="flex-column nav-pills custom-pills gap-2">
                                <Nav.Link active={activeTab === 'general'} onClick={() => setActiveTab('general')} className={`text-start px-3 py-2 rounded-3 d-flex align-items-center ${activeTab === 'general' ? 'bg-primary text-white shadow-sm' : 'text-secondary hover-light'}`} style={{ cursor: 'pointer' }}>
                                    <i className="bi bi-sliders me-3"></i> General
                                </Nav.Link>
                                <Nav.Link active={activeTab === 'security'} onClick={() => setActiveTab('security')} className={`text-start px-3 py-2 rounded-3 d-flex align-items-center ${activeTab === 'security' ? 'bg-primary text-white shadow-sm' : 'text-secondary hover-light'}`} style={{ cursor: 'pointer' }}>
                                    <i className="bi bi-shield-lock me-3"></i> Security
                                </Nav.Link>
                                <Nav.Link active={activeTab === 'notifications'} onClick={() => setActiveTab('notifications')} className={`text-start px-3 py-2 rounded-3 d-flex align-items-center ${activeTab === 'notifications' ? 'bg-primary text-white shadow-sm' : 'text-secondary hover-light'}`} style={{ cursor: 'pointer' }}>
                                    <i className="bi bi-bell me-3"></i> Notifications
                                </Nav.Link>
                                <Nav.Link active={activeTab === 'system'} onClick={() => setActiveTab('system')} className={`text-start px-3 py-2 rounded-3 d-flex align-items-center ${activeTab === 'system' ? 'bg-danger text-white shadow-glow-danger' : 'text-danger hover-light'}`} style={{ cursor: 'pointer' }}>
                                    <i className="bi bi-hdd-network me-3"></i> System
                                </Nav.Link>
                            </Nav>

                            <hr className="border-secondary border-opacity-25 my-4" />

                            <Button variant="outline-danger" className="w-100 rounded-pill py-2" onClick={handleLogout}>
                                <i className="bi bi-box-arrow-right me-2"></i> Logout
                            </Button>
                        </Card>
                    </Col>

                    {/* Right Content Area */}
                    <Col lg={9}>
                        <Card className="glass-card border-0 p-4 h-100 position-relative overflow-hidden">

                            {/* General Settings */}
                            {activeTab === 'general' && (
                                <div className="fade-in-up">
                                    <h4 className="text-light fw-bold mb-4 border-bottom border-secondary border-opacity-25 pb-3">General Information</h4>
                                    <Form>
                                        <Row className="mb-4">
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label className="text-secondary small text-uppercase fw-bold">Site Name</Form.Label>
                                                    <Form.Control type="text" defaultValue="FIT BHARAT" className="bg-dark text-light border-secondary p-3 rounded-3" />
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label className="text-secondary small text-uppercase fw-bold">Support Email</Form.Label>
                                                    <Form.Control type="email" defaultValue="admin@fitbharat.com" className="bg-dark text-light border-secondary p-3 rounded-3" />
                                                </Form.Group>
                                            </Col>
                                        </Row>
                                        <Form.Group className="mb-4">
                                            <Form.Label className="text-secondary small text-uppercase fw-bold">Tagline</Form.Label>
                                            <Form.Control type="text" defaultValue="Swasth Bharat, Fit Bharat" className="bg-dark text-light border-secondary p-3 rounded-3" />
                                        </Form.Group>
                                        <Form.Group className="mb-4">
                                            <Form.Label className="text-secondary small text-uppercase fw-bold">Meta Description</Form.Label>
                                            <Form.Control as="textarea" rows={3} defaultValue="Join the fitness revolution with Fit Bharat." className="bg-dark text-light border-secondary p-3 rounded-3" />
                                        </Form.Group>
                                        <div className="text-end">
                                            <Button variant="primary" className="btn-primary-custom px-4 py-2 rounded-pill fw-bold" onClick={() => alert('Changes Saved!')}>
                                                Save Changes
                                            </Button>
                                        </div>
                                    </Form>
                                </div>
                            )}

                            {/* Security Settings */}
                            {activeTab === 'security' && (
                                <div className="fade-in-up">
                                    <h4 className="text-light fw-bold mb-4 border-bottom border-secondary border-opacity-25 pb-3">Security & Auth</h4>
                                    <Form>
                                        <div className="bg-dark bg-opacity-50 p-4 rounded-3 border border-secondary border-opacity-25 mb-4">
                                            <h6 className="text-white fw-bold mb-3">Change Password</h6>
                                            <Form.Group className="mb-3">
                                                <Form.Label className="text-secondary small">Current Password</Form.Label>
                                                <Form.Control type="password" placeholder="••••••••" className="bg-black text-light border-secondary p-2 rounded-2" />
                                            </Form.Group>
                                            <Row>
                                                <Col md={6}>
                                                    <Form.Group className="mb-3">
                                                        <Form.Label className="text-secondary small">New Password</Form.Label>
                                                        <Form.Control type="password" placeholder="New password" className="bg-black text-light border-secondary p-2 rounded-2" />
                                                    </Form.Group>
                                                </Col>
                                                <Col md={6}>
                                                    <Form.Group className="mb-3">
                                                        <Form.Label className="text-secondary small">Confirm Password</Form.Label>
                                                        <Form.Control type="password" placeholder="Confirm new password" className="bg-black text-light border-secondary p-2 rounded-2" />
                                                    </Form.Group>
                                                </Col>
                                            </Row>
                                            <Button variant="outline-light" className="mt-2 btn-sm rounded-pill px-3">Update Password</Button>
                                        </div>

                                        <div className="d-flex justify-content-between align-items-center p-3 rounded-3 border border-secondary border-opacity-25" style={{ background: 'rgba(255, 193, 7, 0.05)' }}>
                                            <div>
                                                <h6 className="text-warning fw-bold mb-1"><i className="bi bi-shield-exclamation me-2"></i>Two-Factor Authentication</h6>
                                                <p className="text-secondary x-small mb-0">Add an extra layer of security to your account.</p>
                                            </div>
                                            <Button variant="warning" size="sm" className="btn-warning-custom rounded-pill fw-bold">Enable 2FA</Button>
                                        </div>
                                    </Form>
                                </div>
                            )}

                            {/* Notifications Settings */}
                            {activeTab === 'notifications' && (
                                <div className="fade-in-up">
                                    <h4 className="text-light fw-bold mb-4 border-bottom border-secondary border-opacity-25 pb-3">Notification Preferences</h4>

                                    <div className="d-flex flex-column gap-3">
                                        {[
                                            { id: 'signups', icon: 'bi-person-plus-fill', title: 'New User Signups', desc: 'Get notified when a new user registers.' },
                                            { id: 'orders', icon: 'bi-cart-check-fill', title: 'New Orders', desc: 'Receive alerts for new subscription purchases.' },
                                            { id: 'newsletter', icon: 'bi-envelope-paper-fill', title: 'Newsletter Updates', desc: 'Weekly summary of platform analytics.' },
                                            { id: 'alerts', icon: 'bi-exclamation-triangle-fill', title: 'System Alerts', desc: 'Critical errors and system status updates.' }
                                        ].map(item => (
                                            <div key={item.id} className="d-flex align-items-center p-3 rounded-4 bg-dark bg-opacity-25 border border-secondary border-opacity-10 hover-transform transition-all">
                                                <div
                                                    className={`d-flex align-items-center justify-content-center rounded-circle me-3 flex-shrink-0`}
                                                    style={{
                                                        width: '50px',
                                                        height: '50px',
                                                        backgroundColor: notifications[item.id] ? 'rgba(32, 201, 151, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                                                        color: notifications[item.id] ? '#20c997' : '#6c757d',
                                                        transition: 'all 0.3s ease',
                                                        boxShadow: notifications[item.id] ? '0 0 15px rgba(32, 201, 151, 0.2)' : 'none'
                                                    }}
                                                >
                                                    <i className={`bi ${item.icon} fs-4`}></i>
                                                </div>
                                                <div className="flex-grow-1">
                                                    <h6 className="text-light fw-bold mb-1">{item.title}</h6>
                                                    <p className="text-secondary small mb-0 opacity-75">{item.desc}</p>
                                                </div>
                                                <Form.Check
                                                    type="switch"
                                                    id={item.id}
                                                    checked={notifications[item.id]}
                                                    onChange={() => toggleNotification(item.id)}
                                                    className="custom-switch fs-4 ms-3"
                                                    style={{ cursor: 'pointer' }}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* System Settings */}
                            {activeTab === 'system' && (
                                <div className="fade-in-up">
                                    <h4 className="text-danger fw-bold mb-4 border-bottom border-danger border-opacity-25 pb-3">Danger Zone</h4>

                                    <div className="border border-danger border-opacity-25 rounded-3 p-4 bg-danger bg-opacity-10 mb-4">
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <div>
                                                <h6 className="text-light fw-bold">Clear System Cache</h6>
                                                <p className="text-secondary x-small mb-0">Removes all temporary files. May slow down initial page loads.</p>
                                            </div>
                                            <Button variant="outline-danger" size="sm" onClick={() => alert("Cache cleared!")}>Clear Cache</Button>
                                        </div>
                                        <hr className="border-danger opacity-25" />
                                        <div className="d-flex justify-content-between align-items-center">
                                            <div>
                                                <h6 className="text-light fw-bold">Reset Database</h6>
                                                <p className="text-secondary x-small mb-0">Permanently deletes all data. Cannot be undone.</p>
                                            </div>
                                            <Button variant="danger" size="sm" className="btn-danger-custom" onClick={() => confirm("Are you sure? This is irreversible.")}>Reset All Data</Button>
                                        </div>
                                    </div>

                                    <h5 className="text-light fw-bold mb-3">Maintenance</h5>
                                    <div className="d-flex gap-3">
                                        <Button variant="outline-info" className="w-100 py-3 fw-bold">
                                            <i className="bi bi-cloud-download me-2"></i> Download Backup
                                        </Button>
                                        <Button variant="outline-warning" className="w-100 py-3 fw-bold">
                                            <i className="bi bi-bug me-2"></i> View Error Logs
                                        </Button>
                                    </div>
                                </div>
                            )}

                        </Card>
                    </Col>
                </Row>
            </div>
        </AdminLayout>
    );
};

export default AdminSettings;
