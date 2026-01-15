import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const success = login(email, password);
        if (success) {
            // Re-read user from local state/storage implicitly or just handle redirect logic based on email for now
            // or better, let the protected route handle it, but we want smooth UX.
            // Since `login` is synchronous here in our mock:
            if (email === 'admin@admin.com') {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        }
    };

    return (
        <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', paddingTop: '80px' }}>
            <Container>
                <Row className="justify-content-center">
                    <Col md={5}>
                        <div className="glass-card p-5">
                            <div className="text-center mb-4">
                                <h2 className="fw-bold text-gradient mb-2">Welcome Back</h2>
                                <p className="text-secondary small">Login to access your personalized wellness plan</p>
                            </div>
                            <Form onSubmit={handleLogin}>
                                <Form.Group className="mb-3" controlId="formBasicEmail">
                                    <Form.Label>Email address</Form.Label>
                                    <Form.Control
                                        type="email"
                                        placeholder="Enter your email"
                                        className="bg-dark text-light border-secondary"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4" controlId="formBasicPassword">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder="Enter your password"
                                        className="bg-dark text-light border-secondary"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </Form.Group>

                                <Button className="btn-primary-custom w-100 py-2 rounded-pill fw-bold mb-3" type="submit">
                                    Login
                                </Button>

                                <div className="text-center">
                                    <small className="text-secondary">
                                        Don't have an account? <span className="text-info" style={{ cursor: 'pointer' }}>Sign up</span>
                                    </small>
                                </div>
                            </Form>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Login;
