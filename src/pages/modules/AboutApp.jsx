import { Container, Row, Col, Card } from 'react-bootstrap';
import { useData } from '../../context/DataContext';

const AboutApp = () => {
    const { appInfo } = useData();

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh' }}>
            <Container>
                <div className="text-center mb-5">
                    <h2 className="display-4 fw-bold text-gradient">About {appInfo.appName}</h2>
                    <p className="lead text-light opacity-75">{appInfo.tagline}</p>
                </div>

                <Row className="justify-content-center mb-5">
                    <Col md={8}>
                        <Card className="glass-card p-5 border-0">
                            <h3 className="text-light fw-bold mb-4">Empowering a Healthy India</h3>
                            <div className="text-light opacity-75 mb-3" style={{ whiteSpace: 'pre-line' }}>
                                {appInfo.description}
                            </div>

                            <hr className="border-secondary my-4" />

                            <h5 className="text-info mb-3">Key Features</h5>
                            <ul className="text-light opacity-75">
                                {appInfo.features && appInfo.features.length > 0 ? (
                                    appInfo.features.map((feature, index) => (
                                        <li key={index}>{feature}</li>
                                    ))
                                ) : (
                                    <li>No specific features listed yet.</li>
                                )}
                            </ul>

                            <div className="mt-4 pt-3 border-top border-secondary border-opacity-25">
                                <small className="text-muted">Version: {appInfo.version}</small>
                                <br />
                                <small className="text-muted">Contact: {appInfo.contactEmail}</small>
                            </div>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default AboutApp;
