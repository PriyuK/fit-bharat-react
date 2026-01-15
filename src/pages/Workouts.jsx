import { useState } from 'react';
import { Container, Row, Col, Card, Badge, Button, Form, InputGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';

const Workouts = () => {
    const { workouts } = useData();
    const [searchTerm, setSearchTerm] = useState("");
    const [filter, setFilter] = useState("All");

    const filteredWorkouts = workouts.filter(workout => {
        const matchesSearch = workout.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filter === "All" || workout.category === filter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh' }}>
            <Container>
                <div className="text-center mb-5">
                    <h2 className="display-4 fw-bold text-gradient">Explore Workouts</h2>
                    <p className="lead text-light opacity-75">Find the perfect routine for your goals</p>
                </div>

                {/* Filters and Search */}
                <Row className="mb-5 g-3 justify-content-center">
                    <Col md={6}>
                        <InputGroup className="glass-card overflow-hidden">
                            <Form.Control
                                placeholder="Search workouts..."
                                className="bg-transparent text-light border-0 py-2"
                                style={{ boxShadow: 'none' }}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </InputGroup>
                    </Col>
                    <Col md={12} className="text-center mt-3">
                        {['All', 'Strength', 'Cardio', 'Yoga'].map((cat) => (
                            <Button
                                key={cat}
                                variant={filter === cat ? "primary" : "outline-light"}
                                className={`rounded-pill px-4 mx-2 ${filter === cat ? 'btn-primary-custom border-0' : 'glass-card border-0'}`}
                                onClick={() => setFilter(cat)}
                            >
                                {cat}
                            </Button>
                        ))}
                    </Col>
                </Row>

                {/* Content Grid */}
                <Row className="g-4 mb-5">
                    {filteredWorkouts.map(workout => (
                        <Col key={workout.id} md={4}>
                            <Card className="h-100 glass-card text-light border-0 overflow-hidden hover-card">
                                <Card.Img variant="top" src={workout.image} style={{ height: '200px', objectFit: 'cover' }} />
                                <Card.Body className="d-flex flex-column">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <Badge bg="dark" className="border border-secondary">{workout.category}</Badge>
                                        <small className="text-info">{workout.duration}</small>
                                    </div>
                                    <Card.Title className="fw-bold">{workout.title}</Card.Title>
                                    <Card.Text className="small opacity-75 flex-grow-1">
                                        {workout.description}
                                    </Card.Text>
                                    <div className="mt-3 d-flex justify-content-between align-items-center">
                                        <span className={`badge ${workout.difficulty === 'High' ? 'bg-danger' :
                                            workout.difficulty === 'Medium' ? 'bg-warning text-dark' : 'bg-success'
                                            }`}>
                                            {workout.difficulty}
                                        </span>
                                        <Button as={Link} to={`/workouts/${workout.id}`} variant="link" className="text-decoration-none text-info p-0">
                                            Start Now &rarr;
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

export default Workouts;
