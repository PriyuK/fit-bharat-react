import { Badge, Button, Table, ProgressBar, Row, Col } from 'react-bootstrap';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import './AdminDashboard.css';
import { useData } from '../../context/DataContext';

const AdminDashboard = () => {
    const { users } = useData();

    const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
    const [showEmailModal, setShowEmailModal] = useState(false);
    const [announcement, setAnnouncement] = useState({ title: '', message: '' });
    const [email, setEmail] = useState({ recipient: '', subject: '', body: '' });

    const handleSendAnnouncement = () => {
        if (!announcement.title || !announcement.message) return alert("Please fill all fields");
        alert(`Announcement Sent!\nTitle: ${announcement.title}\nMessage: ${announcement.message}`);
        setShowAnnouncementModal(false);
        setAnnouncement({ title: '', message: '' });
    };

    const handleSendEmail = () => {
        if (!email.recipient || !email.subject || !email.body) return alert("Please fill all fields");
        alert(`Email Sent to ${email.recipient}!\nSubject: ${email.subject}`);
        setShowEmailModal(false);
        setEmail({ recipient: '', subject: '', body: '' });
    };

    return (
        <AdminLayout>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="text-light fw-bold fs-3 mb-1">Dashboard Overview</h2>
                    <p className="text-secondary small mb-0">Welcome back, here's what's happening today.</p>
                </div>
                <div className="d-flex align-items-center gap-3">
                    <div className="text-light small bg-dark bg-opacity-50 px-3 py-2 rounded-pill border border-secondary border-opacity-25">
                        <span className="dot bg-success d-inline-block rounded-circle me-2" style={{ width: '6px', height: '6px' }}></span>
                        All Systems Operational
                    </div>
                </div>
            </div>

            <div className="bento-grid">
                {/* 1. PLANS & REVENUE BREAKDOWN - [SPAN 2 COLS] */}
                <div className="bento-card span-col-2">
                    <div className="d-flex justify-content-between align-items-start mb-4">
                        <div>
                            <h6 className="text-secondary text-uppercase small fw-bold letter-spacing-1 mb-1">Total Revenue</h6>
                            <h2 className="display-5 fw-bold text-gradient mb-0">₹ 12,50,400</h2>
                            <small className="text-success"><i className="bi bi-arrow-up-right"></i> +18.2% vs last month</small>
                        </div>
                        <div className="text-end">
                            <Button onClick={() => alert("Revenue Reports are coming soon!")} variant="outline-light" size="sm" className="rounded-pill px-3" style={{ fontSize: '0.75rem' }}>View Report</Button>
                        </div>
                    </div>

                    <Row className="align-items-end mt-auto g-4">
                        <Col xs={7}>
                            <div className="d-flex align-items-end justify-content-between w-100" style={{ height: '60px' }}>
                                {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
                                    <div key={i} style={{ width: '6%', height: `${h}%`, background: `linear-gradient(to top, #0d6efd ${h}%, transparent)`, borderRadius: '2px', opacity: 0.8 }}></div>
                                ))}
                            </div>
                        </Col>
                        <Col xs={5}>
                            <div className="bg-dark bg-opacity-25 p-3 rounded-3 border border-light border-opacity-10">
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="small text-secondary">Premium</span>
                                    <span className="small text-light fw-bold">65%</span>
                                </div>
                                <ProgressBar now={65} variant="primary" style={{ height: '4px' }} className="mb-3" />
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="small text-secondary">Standard</span>
                                    <span className="small text-light fw-bold">35%</span>
                                </div>
                                <ProgressBar now={35} variant="info" style={{ height: '4px' }} />
                            </div>
                        </Col>
                    </Row>
                </div>

                {/* 2. USER ACTIVITY - [SPAN 1 COL] */}
                <div className="bento-card">
                    <div className="d-flex justify-content-between mb-4">
                        <div className="rounded-circle bg-primary bg-opacity-10 p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                            <i className="bi bi-people-fill text-primary"></i>
                        </div>
                        <Badge bg="success" className="align-self-start bg-opacity-25 text-success border border-success border-opacity-25">+12%</Badge>
                    </div>
                    <div>
                        <h3 className="fw-bold text-light mb-1">{users.length}</h3>
                        <p className="text-secondary small mb-3">Total Registered Users</p>

                        <div className="d-flex align-items-center justify-content-between pt-3 border-top border-secondary border-opacity-25">
                            <div>
                                <div className="h5 fw-bold text-white mb-0">{users.filter(u => u.status === 'Active').length}</div>
                                <small className="text-secondary" style={{ fontSize: '0.7rem' }}>Active Now</small>
                            </div>
                            <div className="text-end">
                                <div className="h5 fw-bold text-success mb-0">42</div>
                                <small className="text-secondary" style={{ fontSize: '0.7rem' }}>Online Now</small>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. SYSTEM STATUS & SUPPORT - [SPAN 1 COL] */}
                <div className="bento-card">
                    <div className="d-flex justify-content-between mb-3">
                        <div className="rounded-circle bg-warning bg-opacity-10 p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                            <i className="bi bi-shield-check text-warning"></i>
                        </div>
                        <div className="text-end">
                            <span className="badge bg-danger bg-opacity-10 text-danger border border-danger border-opacity-10">12 Pending</span>
                        </div>
                    </div>

                    <div className="mt-2">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="text-secondary small">Server Load</span>
                            <span className="text-success small fw-bold">23%</span>
                        </div>
                        <ProgressBar now={23} variant="success" style={{ height: '4px' }} className="mb-4 bg-opacity-10" />

                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="text-secondary small">Database</span>
                            <span className="text-primary small fw-bold">45%</span>
                        </div>
                        <ProgressBar now={45} variant="primary" style={{ height: '4px' }} className="mb-2 bg-opacity-10" />

                        <div className="text-center mt-3">
                            <Button onClick={() => alert("System Logs are restricted in this view.")} variant="link" className="text-light p-0 text-decoration-none small" style={{ fontSize: '0.75rem' }}>View System Logs &rarr;</Button>
                        </div>
                    </div>
                </div>

                {/* 4. RECENT SIGNUPS - [SPAN 2 ROW] */}
                <div className="bento-card span-row-2">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h6 className="text-light fw-bold mb-0">Recent Signups</h6>
                        <Button as={Link} to="/admin/users" variant="link" className="text-info p-0 text-decoration-none small">View All</Button>
                    </div>
                    <div className="flex-grow-1 overflow-auto no-scrollbar signup-list pe-2">
                        {users.slice(0, 7).map((u, i) => (
                            <div key={i} className="signup-item">
                                <div className="d-flex align-items-center">
                                    <div className="user-avatar me-3">
                                        {u.name.charAt(0)}
                                    </div>
                                    <div className="lh-1">
                                        <div className="fw-bold text-light mb-1" style={{ fontSize: '0.9rem' }}>{u.name}</div>
                                        <div className="text-secondary d-flex align-items-center" style={{ fontSize: '0.75rem' }}>
                                            <span className={`width-8 height-8 rounded-circle me-2 ${u.plan === 'Premium' ? 'bg-warning' : u.plan === 'Pro' ? 'bg-info' : 'bg-secondary'}`}></span>
                                            {u.plan} • {u.joinDate}
                                        </div>
                                    </div>
                                </div>
                                <Badge bg={u.status === 'Active' ? 'success' : 'warning'} className="bg-opacity-10 text-uppercase border width-auto" style={{
                                    color: u.status === 'Active' ? '#00ff88' : '#ffc107',
                                    borderColor: u.status === 'Active' ? 'rgba(0,255,136,0.2)' : 'rgba(255,193,7,0.2)',
                                    fontSize: '0.65rem',
                                    padding: '0.4em 0.8em'
                                }}>
                                    {u.status}
                                </Badge>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 5. POPULAR CLASSES - [SPAN 1 COL] */}
                <div className="bento-card">
                    <h6 className="text-secondary text-uppercase small fw-bold mb-4" style={{ fontSize: '0.7rem' }}>Class Attendance</h6>
                    <div className="d-flex align-items-center mb-3">
                        <div className="me-3 text-center" style={{ width: '40px' }}>
                            <i className="bi bi-heart-pulse text-info fs-4"></i>
                        </div>
                        <div className="flex-grow-1">
                            <div className="d-flex justify-content-between mb-1">
                                <span className="small text-light">Cardio Blast</span>
                                <span className="small text-info">450</span>
                            </div>
                            <ProgressBar now={85} variant="info" style={{ height: '4px' }} />
                        </div>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                        <div className="me-3 text-center" style={{ width: '40px' }}>
                            <i className="bi bi-lightning-charge text-warning fs-4"></i>
                        </div>
                        <div className="flex-grow-1">
                            <div className="d-flex justify-content-between mb-1">
                                <span className="small text-light">Strength</span>
                                <span className="small text-warning">320</span>
                            </div>
                            <ProgressBar now={60} variant="warning" style={{ height: '4px' }} />
                        </div>
                    </div>
                    <div className="d-flex align-items-center">
                        <div className="me-3 text-center" style={{ width: '40px' }}>
                            <i className="bi bi-flower1 text-success fs-4"></i>
                        </div>
                        <div className="flex-grow-1">
                            <div className="d-flex justify-content-between mb-1">
                                <span className="small text-light">Yoga flow</span>
                                <span className="small text-success">210</span>
                            </div>
                            <ProgressBar now={40} variant="success" style={{ height: '4px' }} />
                        </div>
                    </div>
                </div>

                {/* 6. QUICK ACTIONS - [SPAN 2 COLS] */}
                <div className="bento-card span-col-2">
                    <h6 className="text-secondary text-uppercase small fw-bold mb-3" style={{ fontSize: '0.7rem' }}>Quick Actions</h6>
                    <div className="d-flex align-items-center h-100 gap-3">
                        <div onClick={() => window.location.href = '/admin/workouts'} className="quick-action-btn rounded-4 p-3 flex-fill text-center">
                            <div className="icon-box bg-primary bg-opacity-10 text-primary">
                                <i className="bi bi-plus-lg"></i>
                            </div>
                            <h6 className="text-light mb-1 small fw-bold">Add Workout</h6>
                            <small className="text-secondary" style={{ fontSize: '0.7rem' }}>Create new routine</small>
                        </div>
                        <div onClick={() => window.location.href = '/admin/diet'} className="quick-action-btn rounded-4 p-3 flex-fill text-center">
                            <div className="icon-box bg-info bg-opacity-10 text-info">
                                <i className="bi bi-egg-fried"></i>
                            </div>
                            <h6 className="text-light mb-1 small fw-bold">Add Diet Plan</h6>
                            <small className="text-secondary" style={{ fontSize: '0.7rem' }}>New meal recipe</small>
                        </div>
                        <div onClick={() => setShowAnnouncementModal(true)} className="quick-action-btn rounded-4 p-3 flex-fill text-center">
                            <div className="icon-box bg-warning bg-opacity-10 text-warning">
                                <i className="bi bi-megaphone"></i>
                            </div>
                            <h6 className="text-light mb-1 small fw-bold">Announcement</h6>
                            <small className="text-secondary" style={{ fontSize: '0.7rem' }}>Notify all users</small>
                        </div>
                        <div onClick={() => setShowEmailModal(true)} className="quick-action-btn rounded-4 p-3 flex-fill text-center">
                            <div className="icon-box bg-danger bg-opacity-10 text-danger">
                                <i className="bi bi-envelope"></i>
                            </div>
                            <h6 className="text-light mb-1 small fw-bold">Send Email</h6>
                            <small className="text-secondary" style={{ fontSize: '0.7rem' }}>Direct message</small>
                        </div>
                    </div>
                </div>

                {/* 7. ROW 3 - COL 2: TOP REGIONS */}
                <div className="bento-card">
                    <h6 className="text-secondary text-uppercase small fw-bold mb-3" style={{ fontSize: '0.7rem' }}>Top Cities</h6>
                    <div className="d-flex flex-column gap-3 justify-content-center h-100">
                        <div className="d-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center">
                                <span className="text-light small fw-bold me-2">Mumbai</span>
                                <span className="text-secondary small" style={{ fontSize: '0.7rem' }}>35%</span>
                            </div>
                            <div className="progress flex-grow-1 ms-3" style={{ height: '4px', maxWidth: '60px' }}>
                                <div className="progress-bar bg-primary" style={{ width: '35%' }}></div>
                            </div>
                        </div>
                        <div className="d-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center">
                                <span className="text-light small fw-bold me-2">Delhi</span>
                                <span className="text-secondary small" style={{ fontSize: '0.7rem' }}>28%</span>
                            </div>
                            <div className="progress flex-grow-1 ms-3" style={{ height: '4px', maxWidth: '60px' }}>
                                <div className="progress-bar bg-info" style={{ width: '28%' }}></div>
                            </div>
                        </div>
                        <div className="d-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center">
                                <span className="text-light small fw-bold me-2">Bangalore</span>
                                <span className="text-secondary small" style={{ fontSize: '0.7rem' }}>22%</span>
                            </div>
                            <div className="progress flex-grow-1 ms-3" style={{ height: '4px', maxWidth: '60px' }}>
                                <div className="progress-bar bg-warning" style={{ width: '22%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 8. ROW 3 - COL 3: DEMOGRAPHICS */}
                <div className="bento-card">
                    <h6 className="text-secondary text-uppercase small fw-bold mb-3" style={{ fontSize: '0.7rem' }}>Demographics</h6>
                    <div className="text-center my-auto">
                        <div className="d-flex justify-content-center align-items-end gap-2 mb-2" style={{ height: '60px' }}>
                            <div className="bg-primary bg-opacity-75 rounded-top" style={{ width: '20px', height: '60%' }} title="Male"></div>
                            <div className="bg-danger bg-opacity-75 rounded-top" style={{ width: '20px', height: '45%' }} title="Female"></div>
                            <div className="bg-success bg-opacity-75 rounded-top" style={{ width: '20px', height: '80%' }} title="18-24"></div>
                            <div className="bg-warning bg-opacity-75 rounded-top" style={{ width: '20px', height: '30%' }} title="25-35"></div>
                            <div className="bg-info bg-opacity-75 rounded-top" style={{ width: '20px', height: '50%' }} title="35+"></div>
                        </div>
                        <div className="d-flex justify-content-between px-2">
                            <div className="text-start">
                                <div className="text-light fw-bold h5 mb-0">65%</div>
                                <small className="text-secondary" style={{ fontSize: '0.6rem' }}>Male</small>
                            </div>
                            <div className="text-end">
                                <div className="text-light fw-bold h5 mb-0">35%</div>
                                <small className="text-secondary" style={{ fontSize: '0.6rem' }}>Female</small>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 9. ROW 3 - COL 4: FEEDBACK */}
                <div className="bento-card">
                    <h6 className="text-secondary text-uppercase small fw-bold mb-2" style={{ fontSize: '0.7rem' }}>Feedback</h6>
                    <div className="text-center">
                        <h1 className="display-4 fw-bold text-gradient mb-0">4.8</h1>
                        <div className="text-warning small mb-2">
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-half"></i>
                        </div>
                        <small className="text-secondary d-block" style={{ fontSize: '0.7rem' }}>Based on 850 reviews</small>
                        <Badge bg="success" className="bg-opacity-25 text-success border border-success border-opacity-25 mt-2 rounded-pill px-3">Excellent</Badge>
                    </div>
                </div>

            </div>

            {/* ANNOUNCEMENT MODAL */}
            {showAnnouncementModal && (
                <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="glass-modal-content modal-content bg-dark text-light border-secondary">
                            <div className="modal-header border-bottom border-secondary border-opacity-25">
                                <h5 className="modal-title">Make Announcement</h5>
                                <button className="btn-close btn-close-white" onClick={() => setShowAnnouncementModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label small text-secondary">Title</label>
                                    <input type="text" className="form-control bg-dark text-light border-secondary" value={announcement.title} onChange={(e) => setAnnouncement({ ...announcement, title: e.target.value })} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small text-secondary">Message</label>
                                    <textarea className="form-control bg-dark text-light border-secondary" rows="3" value={announcement.message} onChange={(e) => setAnnouncement({ ...announcement, message: e.target.value })}></textarea>
                                </div>
                            </div>
                            <div className="modal-footer border-top border-secondary border-opacity-25">
                                <Button variant="secondary" onClick={() => setShowAnnouncementModal(false)}>Close</Button>
                                <Button variant="warning" onClick={handleSendAnnouncement}>Send Announcement</Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* EMAIL MODAL */}
            {showEmailModal && (
                <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="glass-modal-content modal-content bg-dark text-light border-secondary">
                            <div className="modal-header border-bottom border-secondary border-opacity-25">
                                <h5 className="modal-title">Send Email</h5>
                                <button className="btn-close btn-close-white" onClick={() => setShowEmailModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label small text-secondary">Recipient</label>
                                    <input type="email" placeholder="user@example.com" className="form-control bg-dark text-light border-secondary" value={email.recipient} onChange={(e) => setEmail({ ...email, recipient: e.target.value })} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small text-secondary">Subject</label>
                                    <input type="text" className="form-control bg-dark text-light border-secondary" value={email.subject} onChange={(e) => setEmail({ ...email, subject: e.target.value })} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small text-secondary">Body</label>
                                    <textarea className="form-control bg-dark text-light border-secondary" rows="4" value={email.body} onChange={(e) => setEmail({ ...email, body: e.target.value })}></textarea>
                                </div>
                            </div>
                            <div className="modal-footer border-top border-secondary border-opacity-25">
                                <Button variant="secondary" onClick={() => setShowEmailModal(false)}>Close</Button>
                                <Button variant="danger" onClick={handleSendEmail}>Send Email</Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout >
    );
};
export default AdminDashboard;
