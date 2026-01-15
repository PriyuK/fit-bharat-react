import { useState, useEffect } from 'react';
import { Container, Navbar, Nav, Button, NavDropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navigation = () => {
    const { user } = useAuth();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <Navbar
            expand="lg"
            variant="dark"
            className={`fixed-top transition-all duration-300 ${isScrolled ? 'bg-dark shadow-lg py-2' : 'glass-card m-3 py-3'}`}
            style={{ transition: 'all 0.3s ease-in-out' }}
        >
            <Container>
                <Navbar.Brand as={Link} to="/" className="fw-bold fs-3 text-gradient">FIT BHARAT</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-center">
                        <Nav.Link as={Link} to="/" className="text-light fw-medium">Home</Nav.Link>
                        <Nav.Link as={Link} to="/workouts" className="text-light fw-medium">Workouts</Nav.Link>
                        <Nav.Link as={Link} to="/diet" className="text-light fw-medium">Diet</Nav.Link>

                        <NavDropdown title={<span className="text-light fw-medium">About</span>} id="about-nav-dropdown" menuVariant="dark">
                            <NavDropdown.Item as={Link} to="/about-app"><i className="bi bi-phone me-2"></i> About App</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/about-dr-lalit"><i className="bi bi-person-badge me-2"></i> Dr. Lalit Makhija</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item as={Link} to="/about"><i className="bi bi-info-circle me-2"></i> Our Mission</NavDropdown.Item>
                        </NavDropdown>

                        <Nav.Link as={Link} to="/tips" className="text-light fw-medium">Health Tips</Nav.Link>

                        {user ? (
                            user.role === 'admin' ? (
                                <Button as={Link} to="/admin" variant="outline-danger" className="ms-3 rounded-pill px-4">
                                    Admin Dashboard
                                </Button>
                            ) : (
                                <Button as={Link} to="/dashboard" variant="outline-success" className="ms-3 rounded-pill px-4">
                                    Dashboard
                                </Button>
                            )
                        ) : (
                            <Button as={Link} to="/login" variant="outline-light" className="ms-3 rounded-pill px-4">Login</Button>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Navigation;
