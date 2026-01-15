import { Container, Row, Col, Badge, Button, ListGroup } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';

const WorkoutDetails = () => {
    const { id } = useParams();
    const { workouts } = useData();
    const workout = workouts.find(w => w.id === parseInt(id));

    if (!workout) {
        return <div className="text-center text-light mt-5">Workout not found!</div>;
    }

    const steps = workout.steps || (workout.exercises ? workout.exercises.split('\n') : []);
    const benefits = workout.benefits || [];

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '50px' }}>
            <Container>
                <Button as={Link} to="/workouts" variant="outline-light" className="mb-4 rounded-pill">
                    &larr; Back to Workouts
                </Button>

                <Row>
                    <Col md={8}>
                        <div className="position-relative rounded-4 overflow-hidden mb-4" style={{ height: '400px' }}>
                            <img
                                src={workout.image}
                                alt={workout.title}
                                className="w-100 h-100 object-fit-cover"
                            />
                            <div className="position-absolute bottom-0 start-0 w-100 p-4" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
                                <Badge bg="primary" className="mb-2">{workout.category}</Badge>
                                <h1 className="fw-bold text-light">{workout.title}</h1>
                            </div>
                        </div>

                        <div className="glass-card p-4 mb-4">
                            <h3 className="text-gradient fw-bold mb-3">Description</h3>
                            <p className="text-light opacity-75">{workout.description}</p>

                            <h4 className="text-light fw-bold mt-4 mb-3">Routine Steps</h4>
                            <ListGroup variant="flush" className="bg-transparent">
                                {steps.map((step, idx) => (
                                    <ListGroup.Item key={idx} className="bg-transparent text-light border-secondary">
                                        <i className="bi bi-play-circle-fill text-info me-3"></i>
                                        {step}
                                    </ListGroup.Item>
                                ))}
                            </ListGroup>
                        </div>
                    </Col>

                    <Col md={4}>
                        <div className="glass-card p-4 mb-4">
                            <h4 className="text-light fw-bold mb-3">Details</h4>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-secondary">Duration</span>
                                <span className="text-light fw-bold">{workout.duration}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-secondary">Difficulty</span>
                                <span className={`fw-bold ${workout.difficulty === 'High' ? 'text-danger' :
                                    workout.difficulty === 'Medium' ? 'text-warning' : 'text-success'
                                    }`}>
                                    {workout.difficulty}
                                </span>
                            </div>
                        </div>

                        {benefits.length > 0 && (
                            <div className="glass-card p-4">
                                <h4 className="text-light fw-bold mb-3">Benefits</h4>
                                <ul className="text-light opacity-75 list-unstyled">
                                    {benefits.map((benefit, idx) => (
                                        <li key={idx} className="mb-2">
                                            <i className="bi bi-check2-circle text-success me-2"></i>
                                            {benefit}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default WorkoutDetails;
