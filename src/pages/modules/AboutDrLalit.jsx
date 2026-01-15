import { Container, Row, Col, Card } from 'react-bootstrap';
import { useData } from '../../context/DataContext';

const AboutDrLalit = () => {
    const { doctorProfile } = useData();

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh' }}>
            <Container>
                <Row className="align-items-center mb-5">
                    <Col md={5} className="text-center mb-4 mb-md-0">
                        <div className="mx-auto rounded-circle overflow-hidden border border-4 border-info shadow-lg p-1" style={{ maxWidth: '350px', aspectRatio: '1/1' }}>
                            <img
                                src={doctorProfile.image || "https://placehold.co/400x400/212529/ffffff?text=Doctor"}
                                alt={doctorProfile.name}
                                className="w-100 h-100 rounded-circle object-fit-cover"
                            />
                        </div>
                    </Col>
                    <Col md={7}>
                        <h5 className="text-info text-uppercase letter-spacing-2 fw-bold">{doctorProfile.title}</h5>
                        <h1 className="display-4 fw-bold text-light mb-3">{doctorProfile.name}</h1>
                        <p className="lead text-light opacity-75 fst-italic mb-4">
                            "{doctorProfile.specialty} Specialist with {doctorProfile.experience}"
                        </p>

                        <div className="glass-card p-4">
                            <div className="text-light opacity-75 mb-3" style={{ whiteSpace: 'pre-line' }}>
                                {doctorProfile.bio}
                            </div>
                        </div>

                        <div className="mt-4 d-flex gap-3">
                            {doctorProfile.socials?.linkedin && (
                                <a href={doctorProfile.socials.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline-light rounded-pill px-4">
                                    <i className="bi bi-linkedin me-2"></i> LinkedIn
                                </a>
                            )}
                            {doctorProfile.socials?.twitter && (
                                <a href={doctorProfile.socials.twitter} target="_blank" rel="noreferrer" className="btn btn-outline-light rounded-pill px-4">
                                    <i className="bi bi-twitter-x me-2"></i> Twitter
                                </a>
                            )}
                        </div>
                    </Col>
                </Row>

                <Row className="g-4 mb-5">
                    <Col md={4}>
                        <Card className="glass-card p-4 text-center h-100 border-0">
                            <div className="fs-1 text-warning mb-3"><i className="bi bi-mortarboard-fill"></i></div>
                            <h5 className="text-light fw-bold">Education</h5>
                            <ul className="list-unstyled text-secondary small mt-3 mb-0">
                                {doctorProfile.education && doctorProfile.education.length > 0 ? (
                                    doctorProfile.education.map((edu, idx) => (
                                        <li key={idx} className="mb-2 border-bottom border-secondary border-opacity-10 pb-2">{edu}</li>
                                    ))
                                ) : (
                                    <li>Credentials verified.</li>
                                )}
                            </ul>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="glass-card p-4 text-center h-100 border-0">
                            <div className="fs-1 text-info mb-3"><i className="bi bi-book"></i></div>
                            <h5 className="text-light fw-bold">Experience</h5>
                            <p className="text-secondary small mt-3">
                                Over <strong>{doctorProfile.experience}</strong> of dedicated service in {doctorProfile.specialty}.
                                Committed to providing patient-centered care and advanced therapeutic solutions.
                            </p>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="glass-card p-4 text-center h-100 border-0">
                            <div className="fs-1 text-success mb-3"><i className="bi bi-people"></i></div>
                            <h5 className="text-light fw-bold">Specialty</h5>
                            <p className="text-secondary small mt-3">
                                Expert in <strong>{doctorProfile.specialty}</strong>.
                                Focusing on holistic recovery, pain management, and functional rehabilitation.
                            </p>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default AboutDrLalit;
