import { useState, useMemo, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { checkupGuidelines as initialData } from '../../data/checkupGuidelines';

const RoutineCheckups = () => {
    // 1. Data Source
    const [guidelines, setGuidelines] = useState(initialData);

    useEffect(() => {
        const savedData = localStorage.getItem('fit_bharat_guidelines_v2');
        if (savedData) setGuidelines(JSON.parse(savedData));
    }, []);

    // 2. Mock User
    const [userProfile] = useState({
        name: 'Sneha Patel',
        age: 29,
        gender: 'Female',
        // User has conditions in multiple pillars now? 
        // For simplicity, we assume 'conditions' is a flat list of strings, 
        // and we match them against the detailed guidelines.
        conditions: ['Diabetes Mellitus', 'Stress', 'Social Isolation'],
    });

    // 3. Logic to Distribute Checks into 4 Categories
    const pillars = [
        { key: 'physical', label: 'Physical', icon: 'bi-heart-pulse', color: 'danger', desc: 'Body Health' },
        { key: 'mental', label: 'Mental', icon: 'bi-brain', color: 'primary', desc: 'Emotional Balance' },
        { key: 'social', label: 'Social', icon: 'bi-people', color: 'success', desc: 'Connections' },
        { key: 'spiritual', label: 'Spiritual', icon: 'bi-stars', color: 'warning', desc: 'Inner Purpose' },
    ];

    const getPillarData = (pillarKey) => {
        if (!guidelines[pillarKey]) return [];

        let strategies = [];
        const pillar = guidelines[pillarKey];

        // A. Conditions
        Object.values(pillar.conditions).forEach(group => {
            group.forEach(item => {
                // Heuristic match: check if user has this condition
                // Or if it's a general recommendation?
                // For this demo, we check exact match, or if user has *some* condition in this group
                if (userProfile.conditions.includes(item.condition)) {
                    strategies.push({ ...item, type: 'Condition', priority: 'High' });
                }
            });
        });

        // B. Age/General
        if (pillar.ageBased) {
            pillar.ageBased.forEach(item => {
                // Check range
                // Simplified matching for strict string ranges in this version
                // Logic: accept all 'All' or matches

                let match = false;

                // Very simple logic for demo stability
                if (item.range === 'All') match = true;
                else if (item.range.includes('-')) {
                    const [min, max] = item.range.split('-').map(Number);
                    if (userProfile.age >= min && userProfile.age <= max) match = true;
                } else if (item.range.includes('+')) {
                    if (userProfile.age >= parseInt(item.range)) match = true;
                }

                if (match && (item.gender === 'All' || item.gender === userProfile.gender)) {
                    strategies.push({ ...item, type: 'Routine', priority: 'Standard' });
                }
            });
        }
        return strategies;
    };


    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh' }}>
            <Container>
                {/* Header */}
                <div className="mb-5 text-center">
                    <h6 className="text-info text-uppercase letter-spacing-2 mb-2">Holistic Wellness</h6>
                    <h2 className="display-4 fw-bold text-gradient">My 4-Dimension Care Plan</h2>
                    <p className="text-light opacity-75">Balanced health protocols for body, mind, relationships, and spirit.</p>
                </div>

                {/* 4 Pillars Grid */}
                <Row className="g-4">
                    {pillars.map(pillar => {
                        const strategies = getPillarData(pillar.key);
                        const hasItems = strategies.length > 0;

                        return (
                            <Col lg={6} key={pillar.key}>
                                <Card className={`h-100 glass-card border-top border-4 border-${pillar.color} p-4 hover-transform`}>
                                    <div className="d-flex align-items-center mb-4 border-bottom border-secondary border-opacity-25 pb-3">
                                        <div className={`bg-${pillar.color} bg-opacity-25 p-3 rounded-circle text-${pillar.color} me-3`}>
                                            <i className={`bi ${pillar.icon} fs-4`}></i>
                                        </div>
                                        <div>
                                            <h4 className="text-light fw-bold mb-0">{pillar.label} Health</h4>
                                            <small className="text-secondary">{pillar.desc}</small>
                                        </div>
                                        {hasItems && <Badge bg={pillar.color} className="ms-auto text-dark">{strategies.length}</Badge>}
                                    </div>

                                    <div className="d-flex flex-column gap-3">
                                        {hasItems ? strategies.map((item, idx) => (
                                            <div key={idx} className="bg-dark bg-opacity-50 p-3 rounded-3 border border-secondary border-opacity-10">
                                                <div className="d-flex justify-content-between mb-1">
                                                    {item.type === 'Condition' && <Badge bg="danger" className="mb-1 me-auto">Priority</Badge>}
                                                    {item.type === 'Routine' && <Badge bg="info" className="mb-1 me-auto text-dark">Routine</Badge>}
                                                    <span className={`text-${pillar.color} small fw-bold`}>{item.frequency}</span>
                                                </div>
                                                <h6 className="text-light fw-bold mb-1">{item.tests || item.condition}</h6>

                                            </div>
                                        )) : (
                                            <div className="text-center py-4 text-secondary opacity-50">
                                                <i className="bi bi-check2-circle fs-1"></i>
                                                <p className="mb-0 small">No pending actions</p>
                                            </div>
                                        )}
                                    </div>

                                    {hasItems && <Button variant={`outline-${pillar.color}`} className="w-100 mt-4 rounded-pill">View Details</Button>}
                                </Card>
                            </Col>
                        );
                    })}
                </Row>
            </Container>
        </div>
    );
};

export default RoutineCheckups;
