import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Signup = () => {
    return (
        <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', paddingTop: '80px' }}>
            <Container>
                <Row className="justify-content-center">
                    <Col md={5}>
                        <div className="glass-card p-5">
                            <h2 className="text-center fw-bold mb-4 text-gradient">Create Account</h2>
                            <Form>
                                <Form.Group className="mb-3" controlId="formBasicName">
                                    <Form.Label>Full Name</Form.Label>
                                    <Form.Control type="text" placeholder="Enter your name" className="bg-dark text-light border-secondary" />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formBasicEmail">
                                    <Form.Label>Email address</Form.Label>
                                    <Form.Control type="email" placeholder="Enter email" className="bg-dark text-light border-secondary" />
                                </Form.Group>

                                <Form.Group className="mb-4" controlId="formBasicPassword">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control type="password" placeholder="Password" className="bg-dark text-light border-secondary" />
                                </Form.Group>

                                <Button className="btn-primary-custom w-100 py-2 rounded-pill fw-bold mb-3" type="submit">
                                    Sign Up
                                </Button>
                            </Form>
                            <p className="text-center text-light opacity-75 mt-3">
                                Already have an account? <Link to="/login" className="text-info text-decoration-none">Login</Link>
                            </p>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Signup;
