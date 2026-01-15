import { useState } from 'react';
import { Container, Row, Col, Card, Badge, Button, Tabs, Tab } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';

const DietPlans = () => {
    const { dietPlans } = useData();
    const [key, setKey] = useState('all');

    const filteredDiets = key === 'all'
        ? dietPlans
        : dietPlans.filter(diet => diet.category.toLowerCase().replace(' ', '') === key);

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh' }}>
            <Container>
                <div className="text-center mb-5">
                    <h2 className="display-4 fw-bold text-gradient">Nutrition & Diet</h2>
                    <p className="lead text-light opacity-75">Fuel your body with the right nutrients</p>
                </div>

                <div className="custom-tabs mb-5 d-flex justify-content-center">
                    <Tabs
                        id="diet-tabs"
                        activeKey={key}
                        onSelect={(k) => setKey(k)}
                        className="mb-3 border-0 border-bottom-0"
                    >
                        <Tab eventKey="all" title={<span className="text-light px-3">All Recipes</span>} />
                        <Tab eventKey="musclegain" title={<span className="text-light px-3">Muscle Gain</span>} />
                        <Tab eventKey="weightloss" title={<span className="text-light px-3">Weight Loss</span>} />
                        <Tab eventKey="energy" title={<span className="text-light px-3">Energy</span>} />
                    </Tabs>
                </div>

                <Row className="g-4 mb-5">
                    {filteredDiets.map(diet => (
                        <Col key={diet.id} md={4}>
                            <Card className="h-100 glass-card text-light border-0 overflow-hidden hover-card">
                                <div className="position-relative">
                                    <Card.Img variant="top" src={diet.image} style={{ height: '200px', objectFit: 'cover' }} />
                                    <Badge bg="success" className="position-absolute top-0 end-0 m-2">{diet.calories}</Badge>
                                </div>
                                <Card.Body className="d-flex flex-column">
                                    <div className="mb-2">
                                        {diet.tags.map((tag, idx) => (
                                            <Badge key={idx} bg="secondary" className="me-1 bg-opacity-50">{tag}</Badge>
                                        ))}
                                    </div>
                                    <Card.Title className="fw-bold">{diet.title}</Card.Title>
                                    <Card.Text className="small opacity-75 flex-grow-1">
                                        {diet.description}
                                    </Card.Text>
                                    <div className="mt-3 d-flex justify-content-between align-items-center border-top border-secondary pt-3">
                                        <small className="text-warning"><i className="bi bi-clock"></i> {diet.time}</small>
                                        <Button as={Link} to={`/diet/${diet.id}`} variant="outline-info" size="sm" className="rounded-pill px-3">
                                            View Recipe
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};
export default DietPlans;
