import { Container, Navbar, Nav, Button, Badge } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import './AdminDashboard.css';

const AdminLayout = ({ children }) => {
    const location = useLocation();

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#0f172a', overflow: 'hidden', padding: '1rem', position: 'relative' }} className="d-flex">


            {/* Floating Sidebar */}
            <div className="d-none d-md-flex flex-column p-4 glass-card border-secondary border-opacity-25 flex-shrink-0" style={{ width: '280px', minWidth: '280px', height: 'calc(100vh - 2rem)', borderRadius: '24px', zIndex: 1, position: 'relative' }}>
                <div className="mb-5 text-center">
                    <span className="fw-bold fs-4 text-gradient">FIT BHARAT</span> <Badge bg="danger" className="ms-2 small align-top">ADMIN</Badge>
                </div>

                <Nav className="flex-column gap-2 flex-grow-1">
                    <Nav.Link as={Link} to="/admin" className={`rounded-pill mb-2 fw-medium d-flex align-items-center px-4 py-3 ${location.pathname === '/admin' ? 'bg-primary text-white shadow-lg' : 'text-secondary hover-light'}`}>
                        <i className="bi bi-grid-1x2-fill me-3"></i> Dashboard
                    </Nav.Link>
                    <Nav.Link as={Link} to="/admin/users" className={`rounded-pill mb-2 fw-medium d-flex align-items-center px-4 py-3 ${location.pathname === '/admin/users' ? 'bg-primary text-white shadow-lg' : 'text-secondary hover-light'}`}>
                        <i className="bi bi-people-fill me-3"></i> Users
                    </Nav.Link>
                    <Nav.Link as={Link} to="/admin/workouts" className={`rounded-pill mb-2 fw-medium d-flex align-items-center px-4 py-3 ${location.pathname === '/admin/workouts' ? 'bg-primary text-white shadow-lg' : 'text-secondary hover-light'}`}>
                        <i className="bi bi-activity me-3"></i> Workouts
                    </Nav.Link>
                    <Nav.Link as={Link} to="/admin/diet" className={`rounded-pill mb-2 fw-medium d-flex align-items-center px-4 py-3 ${location.pathname === '/admin/diet' ? 'bg-primary text-white shadow-lg' : 'text-secondary hover-light'}`}>
                        <i className="bi bi-egg-fried me-3"></i> Diet Plans
                    </Nav.Link>
                    <Nav.Link as={Link} to="/admin/tasks" className={`rounded-pill mb-2 fw-medium d-flex align-items-center px-4 py-3 ${location.pathname === '/admin/tasks' ? 'bg-primary text-white shadow-lg' : 'text-secondary hover-light'}`}>
                        <i className="bi bi-list-check me-3"></i> Tasks
                    </Nav.Link>
                    <Nav.Link as={Link} to="/admin/health-parameters" className={`rounded-pill mb-2 fw-medium d-flex align-items-center px-4 py-3 ${location.pathname === '/admin/health-parameters' ? 'bg-primary text-white shadow-lg' : 'text-secondary hover-light'}`}>
                        <i className="bi bi-heart-pulse-fill me-3"></i> Health Params
                    </Nav.Link>
                    <Nav.Link as={Link} to="/admin/checkups" className={`rounded-pill mb-2 fw-medium d-flex align-items-center px-4 py-3 ${location.pathname === '/admin/checkups' ? 'bg-primary text-white shadow-lg' : 'text-secondary hover-light'}`}>
                        <i className="bi bi-calendar-check-fill me-3"></i> Checkups
                    </Nav.Link>
                    <Nav.Link as={Link} to="/admin/tips" className={`rounded-pill mb-2 fw-medium d-flex align-items-center px-4 py-3 ${location.pathname === '/admin/tips' ? 'bg-primary text-white shadow-lg' : 'text-secondary hover-light'}`}>
                        <i className="bi bi-journal-medical me-3"></i> Health Tips
                    </Nav.Link>
                    <Nav.Link as={Link} to="/admin/about-app" className={`rounded-pill mb-2 fw-medium d-flex align-items-center px-4 py-3 ${location.pathname === '/admin/about-app' ? 'bg-primary text-white shadow-lg' : 'text-secondary hover-light'}`}>
                        <i className="bi bi-phone me-3"></i> App Content
                    </Nav.Link>
                    <Nav.Link as={Link} to="/admin/about-doctor" className={`rounded-pill mb-2 fw-medium d-flex align-items-center px-4 py-3 ${location.pathname === '/admin/about-doctor' ? 'bg-primary text-white shadow-lg' : 'text-secondary hover-light'}`}>
                        <i className="bi bi-person-badge me-3"></i> Doctor Profile
                    </Nav.Link>
                </Nav>

                <Link to="/admin/settings" className="mt-auto pt-4 border-top border-secondary border-opacity-25 text-decoration-none nav-link p-0">
                    <div className="d-flex align-items-center text-light px-2 py-2 hover-light rounded-3 transition-all cursor-pointer">
                        <div className="rounded-circle bg-gradient d-flex align-items-center justify-content-center me-3 shadow-glow-light" style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>A</div>
                        <div className="lh-1">
                            <div className="fw-bold fs-6">Admin User</div>
                            <small className="text-secondary opacity-75" style={{ fontSize: '0.75rem' }}>Super Admin</small>
                        </div>
                    </div>
                </Link>
            </div>

            {/* Main Content Area */}
            <div className="flex-grow-1 d-flex flex-column ms-3 p-4" style={{ height: 'calc(100vh - 2rem)', overflowY: 'auto', overflowX: 'hidden', borderRadius: '24px', zIndex: 1, position: 'relative' }}>
                <div className="h-100 flex-grow-1">
                    {children}
                </div>
            </div>

            {/* Mobile Nav Toggle (Optional for mobile responsiveness) */}
            <Navbar fixed="top" expand="lg" variant="dark" className="d-md-none bg-dark bg-opacity-95 p-3">
                <Container fluid>
                    <Navbar.Brand className="fw-bold text-gradient">FIT BHARAT</Navbar.Brand>
                    <Navbar.Toggle />
                </Container>
            </Navbar>
        </div>
    );
};

export default AdminLayout;
