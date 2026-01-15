import { useState, useEffect } from 'react';
import { Container, Button, Row, Col, Card, Image, Badge, Modal } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';

const Home = () => {
    const { appInfo, doctorProfile, healthTips } = useData();
    const [lights, setLights] = useState([]);
    const [showTipModal, setShowTipModal] = useState(false);
    const [selectedTip, setSelectedTip] = useState(null);

    // Scroll Reveal Hook
    useEffect(() => {
        const revealElements = document.querySelectorAll('.reveal');
        const reveal = () => {
            revealElements.forEach(element => {
                const windowHeight = window.innerHeight;
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 150;
                if (elementTop < windowHeight - elementVisible) {
                    element.classList.add('active');
                } else {
                    element.classList.remove('active');
                }
            });
        };
        window.addEventListener('scroll', reveal);
        // Trigger once on load
        reveal();
        return () => window.removeEventListener('scroll', reveal);
    }, []);

    // Ambient Lights Logic
    useEffect(() => {
        const getRandomColor = () => {
            const h = Math.floor(Math.random() * 360);
            return `hsla(${h}, 70%, 50%,`;
        };

        // Initial setup
        const initialLights = Array.from({ length: 6 }).map((_, i) => {
            const color = getRandomColor();
            const size = Math.floor(Math.random() * 300) + 200;
            return {
                id: i,
                width: `${size}px`,
                height: `${size}px`,
                background: `radial-gradient(circle, ${color} 0.6) 0%, ${color} 0) 70%)`,
                top: `${Math.random() * 90}%`,
                left: `${Math.random() * 90}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
            };
        });
        setLights(initialLights);

        const interval = setInterval(() => {
            setLights(prevLights => prevLights.map(light => ({
                ...light,
                top: `${Math.random() * 90}%`,
                left: `${Math.random() * 90}%`
            })));
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{ backgroundColor: '#fff' }}>
            {/* 1. HERO SECTION (Dark Blue) */}
            <div className="hero-section d-flex align-items-center justify-content-center position-relative overflow-hidden" style={{ minHeight: '100vh', marginTop: '0', background: 'var(--bg-dark)' }}>
                {/* Dynamic Breathing Ambient Lights */}
                {lights.map(light => (
                    <div
                        key={light.id}
                        className="ambient-light"
                        style={{
                            top: light.top,
                            left: light.left,
                            width: light.width,
                            height: light.height,
                            background: light.background,
                            animationDelay: light.animationDelay,
                            animationDuration: light.animationDuration,
                            transition: 'top 4s ease-in-out, left 4s ease-in-out'
                        }}
                    ></div>
                ))}

                <Container className="text-center position-relative z-1">
                    <h1 className="display-1 fw-bold mb-4">
                        Shape Your <br />
                        <span className="text-gradient">Future Self</span>
                    </h1>
                    <p className="lead mb-5 mx-auto" style={{ color: '#cbd5e1', maxWidth: '600px' }}>
                        {appInfo?.tagline || "The ultimate fitness platform designed for India."}
                    </p>
                    <div className="d-flex gap-3 justify-content-center">
                        <Button className="btn-primary-custom px-5 py-3 rounded-pill fs-5 fw-bold shadow-lg">Start Journey</Button>
                        <Button variant="outline-light" className="px-5 py-3 rounded-pill fs-5 fw-bold glass-card border-0">Learn More</Button>
                    </div>
                </Container>

                {/* Wave Separator */}
                <div className="custom-wave">
                    <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
                    </svg>
                </div>
            </div>

            {/* 2. FEATURES SECTION (White) */}
            <div className="py-5 bg-white text-dark position-relative">
                <Container className="py-5">
                    <div className="text-center mb-5 reveal">
                        <h6 className="text-primary fw-bold text-uppercase letter-spacing-2">Why Choose Us</h6>
                        <h2 className="display-5 fw-bold">Built for your fitness goals</h2>
                    </div>
                    <Row className="g-4">
                        {appInfo?.features?.map((feature, idx) => (
                            <Col md={6} lg={3} key={idx}>
                                <div className="reveal p-4 h-100 rounded-4 border border-light shadow-sm hover-transform text-center bg-light bg-opacity-50">
                                    <div className="rounded-circle bg-primary bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
                                        <i className="bi bi-patch-check-fill text-primary fs-3"></i>
                                    </div>
                                    <h5 className="fw-bold mb-2">{feature}</h5>
                                    <p className="text-secondary small">Comprehensive tools to keep you on track every single day.</p>
                                </div>
                            </Col>
                        )) || (
                                <div className="text-center w-100">Features loading...</div>
                            )}
                    </Row>
                </Container>
            </div>

            {/* 3. DOCTOR PROFILE SECTION (White/Gray) */}
            <div className="py-5 bg-light text-dark">
                <Container className="py-5">
                    <Row className="align-items-center g-5">
                        <Col lg={5} className="reveal">
                            <div className="position-relative">
                                {/* Decor */}
                                <div className="position-absolute bg-primary rounded-circle" style={{ width: '300px', height: '300px', top: '-20px', left: '-20px', opacity: 0.1 }}></div>
                                <Image src={doctorProfile?.image} className="img-fluid rounded-4 shadow-lg position-relative z-1 w-100" style={{ objectFit: 'cover', height: '500px' }} alt={doctorProfile?.name} />
                            </div>
                        </Col>
                        <Col lg={7} className="reveal">
                            <h6 className="text-primary fw-bold text-uppercase letter-spacing-2 mb-2">Meet The Expert</h6>
                            <h2 className="display-4 fw-bold mb-4">{doctorProfile?.name}</h2>
                            <h5 className="text-secondary mb-4">{doctorProfile?.title}</h5>
                            <p className="lead text-secondary mb-4">{doctorProfile?.bio}</p>

                            <Row className="g-3 mb-4">
                                <Col sm={6}>
                                    <div className="d-flex align-items-center">
                                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                                        <span className="fw-medium">{doctorProfile?.experience} Experience</span>
                                    </div>
                                </Col>
                                <Col sm={6}>
                                    <div className="d-flex align-items-center">
                                        <i className="bi bi-people-fill text-info me-2"></i>
                                        <span className="fw-medium">5000+ Patients Treated</span>
                                    </div>
                                </Col>
                                <Col sm={6}>
                                    <div className="d-flex align-items-center">
                                        <i className="bi bi-award-fill text-warning me-2"></i>
                                        <span className="fw-medium">{doctorProfile?.specialty}</span>
                                    </div>
                                </Col>
                            </Row>

                            <Button variant="dark" className="rounded-pill px-4 py-2">Consult Now</Button>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* 3.5 HEALTH TIPS SECTION (Added dynamically) */}
            <div className="py-5 bg-white text-dark border-top border-light">
                <Container className="py-5">
                    <div className="d-flex justify-content-between align-items-end mb-5 reveal">
                        <div>
                            <h6 className="text-primary fw-bold text-uppercase letter-spacing-2">Latest Insights</h6>
                            <h2 className="display-5 fw-bold">Wellness Tips & Articles</h2>
                        </div>
                        <Link to="/health-tips">
                            <Button variant="outline-primary" className="rounded-pill px-4">View All</Button>
                        </Link>
                    </div>

                    <Row className="g-4">
                        {healthTips?.slice(0, 3).map((tip, idx) => (
                            <Col md={4} key={idx}>
                                <Card
                                    className="border-0 shadow-sm h-100 reveal hover-transform overflow-hidden cursor-pointer"
                                    onClick={() => { setSelectedTip(tip); setShowTipModal(true); }}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <div className="bg-light p-4 d-flex align-items-center justify-content-center" style={{ height: '200px', background: `linear-gradient(135deg, ${idx % 2 === 0 ? '#e0f2fe' : '#f0fdf4'}, ${idx % 2 === 0 ? '#bae6fd' : '#dcfce7'})` }}>
                                        <i className={`bi ${tip.category === 'Fitness' ? 'bi-activity' : 'bi-heart-pulse'} display-1 text-primary opacity-25`}></i>
                                    </div>
                                    <Card.Body className="p-4">
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <Badge bg="light" text="dark" className="fw-normal border">{tip.category}</Badge>
                                            <small className="text-muted">{tip.date}</small>
                                        </div>
                                        <h4 className="fw-bold mb-3">{tip.title}</h4>
                                        <p className="text-secondary small line-clamp-3">{tip.content}</p>
                                        <div className="d-flex align-items-center mt-4">
                                            <div className="rounded-circle bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center text-secondary fw-bold" style={{ width: 32, height: 32, fontSize: '0.8rem' }}>
                                                {tip.author.charAt(0)}
                                            </div>
                                            <small className="ms-2 fw-bold text-secondary">{tip.author}</small>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        )) || <p>No tips available yet.</p>}
                    </Row>
                </Container>
            </div>

            {/* Article Modal */}
            <Modal show={showTipModal} onHide={() => setShowTipModal(false)} size="lg" centered>
                <Modal.Header closeButton className="border-0 pb-0">
                    <Modal.Title className="fw-bold fs-3 px-2 pt-2">{selectedTip?.title}</Modal.Title>
                </Modal.Header>
                <Modal.Body className="p-4 p-md-5 pt-2">
                    {selectedTip && (
                        <>
                            <div className="d-flex align-items-center gap-3 mb-4 px-2">
                                <Badge bg="primary" className="fw-normal px-3 py-2 rounded-pill">{selectedTip.category}</Badge>
                                <span className="text-muted small"><i className="bi bi-calendar3 me-2"></i>{selectedTip.date}</span>
                                <span className="text-muted small"><i className="bi bi-person-circle me-2"></i>{selectedTip.author}</span>
                            </div>

                            <hr className="opacity-10 mb-4" />

                            <div className="article-content px-2" style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#334155' }}>
                                {selectedTip.content.split('\n').map((paragraph, index) => (
                                    <p key={index} className="mb-3">{paragraph}</p>
                                ))}
                            </div>
                        </>
                    )}
                </Modal.Body>
                <Modal.Footer className="border-0">
                    <Button variant="secondary" onClick={() => setShowTipModal(false)}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* 4. TESTIMONIALS (White) */}
            <div className="py-5 bg-white text-dark">
                <Container className="py-5">
                    <div className="text-center mb-5 reveal">
                        <h2 className="display-5 fw-bold">Success Stories</h2>
                        <p className="text-secondary">Real transformations from our community.</p>
                    </div>
                    <Row className="g-4">
                        {[1, 2, 3].map((item) => (
                            <Col md={4} key={item}>
                                <Card className="border-0 shadow-sm h-100 reveal">
                                    <Card.Body className="p-4 text-center">
                                        <div className="mb-3 text-warning">
                                            <i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i>
                                        </div>
                                        <p className="text-secondary fst-italic mb-4">"Fit Bharat completely changed my approach to health. The tracking is intuitive and the guidance is top-notch."</p>
                                        <div className="d-flex align-items-center justify-content-center">
                                            <div className="fw-bold">Client {item}</div>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </div>

            {/* 5. FOOTER / CTA (Darkish accent) */}
            <div className="py-5 bg-dark text-white text-center position-relative overflow-hidden">
                <div className="position-absolute w-100 h-100 top-0 start-0 opacity-25" style={{ background: 'linear-gradient(45deg, #0d6efd, #00ff88)' }}></div>
                <Container className="position-relative z-1 reveal py-5">
                    <h2 className="display-4 fw-bold mb-3">Ready to transform?</h2>
                    <p className="lead mb-4 opacity-75">Join thousands of others on their journey to a healthier life.</p>
                    <Button variant="light" size="lg" className="rounded-pill px-5 fw-bold text-primary">Get App Now</Button>
                </Container>
            </div>
        </div>
    );
};

export default Home;
