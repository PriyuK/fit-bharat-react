import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const About = () => {
    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh' }}>
            <Container>
                {/* Hero Section */}
                <div className="text-center mb-5">
                    <h2 className="display-4 fw-bold text-gradient">About Fit Bharat</h2>
                    <p className="lead text-light opacity-75 mx-auto" style={{ maxWidth: '750px' }}>
                        Transforming the nation, one healthy habit at a time.
                    </p>
                </div>

                {/* Mission Section */}
                <Row className="mb-5 align-items-center">
                    <Col md={6} className="mb-4 mb-md-0 order-md-2">
                        <div className="position-relative rounded-4 overflow-hidden" style={{ height: '400px' }}>
                            <img
                                src="https://placehold.co/600x800/0d6efd/ffffff?text=Swasth+Bharat"
                                alt="Mission"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                            <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(to top, rgba(13,110,253,0.5), transparent)' }}></div>
                        </div>
                    </Col>
                    <Col md={6} className="order-md-1">
                        <div className="p-4">
                            <h3 className="fw-bold text-light mb-3">Our Mission</h3>
                            <p className="text-light opacity-75 mb-4">
                                At Fit Bharat, our mission is simple yet profound: to build a <strong>Swasth Bharat (Healthy India)</strong>. We aim to democratize fitness by providing accessible, expert-led guidance that blends modern science with traditional wellness wisdom.
                            </p>
                            <p className="text-light opacity-75">
                                We believe that health is a fundamental right, not a luxury. By leveraging technology, we strive to reach every corner of the nation, inspiring millions to take charge of their physical and mental well-being.
                            </p>
                        </div>
                    </Col>
                </Row>

                {/* Visionary Section - Dr. Lalit Makhija */}
                <div className="glass-card p-5 rounded-4 mb-5">
                    <Row className="align-items-center">
                        <Col md={4} className="text-center mb-4 mb-md-0">
                            <div className="mx-auto rounded-circle overflow-hidden border border-3 border-info" style={{ width: '200px', height: '200px', boxShadow: '0 0 20px rgba(0,255,136,0.3)' }}>
                                <img
                                    src="https://placehold.co/400x400/212529/ffffff?text=Dr.+Lalit"
                                    alt="Dr. Lalit Makhija"
                                    className="w-100 h-100 object-fit-cover"
                                />
                            </div>
                        </Col>
                        <Col md={8}>
                            <h5 className="text-info letter-spacing-2 text-uppercase mb-2">The Visionary</h5>
                            <h2 className="fw-bold text-light mb-3">Dr. Lalit Makhija</h2>
                            <p className="lead text-light opacity-75 fst-italic mb-4">
                                "A healthy nation is a wealthy nation. True progress begins when every citizen is physically and mentally fit to contribute to their fullest potential."
                            </p>
                            <p className="text-light opacity-75">
                                Dr. Lalit Makhija is the driving force behind Fit Bharat. With decades of experience in the medical and wellness field, he envisioned a platform that bridges the gap between medical expertise and daily fitness routines. His dedication to public health and his belief in preventative care have shaped the core values of this initiative.
                            </p>
                            <p className="text-light opacity-75">
                                Under his guidance, Fit Bharat is not just an app, but a movement towards a holistically healthy lifestyle for every Indian.
                            </p>
                        </Col>
                    </Row>
                </div>

                {/* Contact CTA */}
                <div className="text-center mb-5">
                    <h2 className="fw-bold text-light mb-3">Join the Movement</h2>
                    <p className="lead text-light opacity-75 mb-4">Be a part of Dr. Makhija's vision for a fitter India.</p>
                    <Button className="btn-primary-custom px-5 py-3 rounded-pill fw-bold">Get Started Today</Button>
                </div>

            </Container>
        </div>
    );
};

export default About;
