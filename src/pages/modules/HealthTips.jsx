import { Container, Row, Col, Card, Badge } from 'react-bootstrap';

const HealthTips = () => {
    const tips = [
        {
            category: "Nutrition",
            title: "Hydration is Key",
            desc: "Drink at least 8 glasses of water daily to maintain energy levels and skin health.",
            icon: "bi-droplet-fill",
            color: "info"
        },
        {
            category: "Sleep",
            title: "The 7-Hour Rule",
            desc: "Aim for 7-8 hours of quality sleep. It repairs muscles and boosts brain function.",
            icon: "bi-moon-stars-fill",
            color: "primary"
        },
        {
            category: "Mental Health",
            title: "Mindfulness",
            desc: "Take 5 minutes daily for deep breathing or meditation to reduce cortisol levels.",
            icon: "bi-flower1",
            color: "success"
        },
        {
            category: "Exercise",
            title: "Consistency > Intensity",
            desc: "A 20-minute daily walk is better than a 2-hour workout once a week.",
            icon: "bi-activity",
            color: "warning"
        },
        {
            category: "Diet",
            title: "Eat the Rainbow",
            desc: "Include colorful vegetables in your diet to ensure a variety of vitamins.",
            icon: "bi-basket2-fill",
            color: "danger"
        },
        {
            category: "Habit",
            title: "Digital Detox",
            desc: "Avoid screens 1 hour before bed to improve sleep quality.",
            icon: "bi-phone-vibrate",
            color: "secondary"
        }
    ];

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh' }}>
            <Container>
                <div className="text-center mb-5">
                    <h2 className="display-4 fw-bold text-gradient">Daily Health Tips</h2>
                    <p className="lead text-light opacity-75">Small changes for big results</p>
                </div>

                <Row className="g-4">
                    {tips.map((tip, idx) => (
                        <Col key={idx} md={4}>
                            <Card className="glass-card h-100 border-0 p-4 hover-card text-center">
                                <div className={`mx-auto rounded-circle bg-${tip.color} bg-opacity-10 d-flex align-items-center justify-content-center mb-3`} style={{ width: '60px', height: '60px' }}>
                                    <i className={`bi ${tip.icon} text-${tip.color} fs-3`}></i>
                                </div>
                                <h5 className="fw-bold text-light mb-2">{tip.title}</h5>
                                <Badge bg={tip.color} className="mb-3 bg-opacity-25" style={{ color: `var(--bs-${tip.color})` }}>{tip.category}</Badge>
                                <p className="text-secondary small mb-0">{tip.desc}</p>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default HealthTips;
