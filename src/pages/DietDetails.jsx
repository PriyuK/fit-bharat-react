import { Container, Row, Col, Badge, Button, ListGroup } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';

const DietDetails = () => {
    const { id } = useParams();
    const { dietPlans } = useData();
    const diet = dietPlans.find(d => d.id === parseInt(id));

    if (!diet) {
        return <div className="text-center text-light mt-5">Recipe not found!</div>;
    }

    const instructions = Array.isArray(diet.instructions) ? diet.instructions : (diet.instructions ? diet.instructions.split('\n') : []);
    const ingredients = Array.isArray(diet.ingredients) ? diet.ingredients : (diet.ingredients ? diet.ingredients.split('\n') : []);
    const tags = diet.tags || [diet.category];

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '50px' }}>
            <Container>
                <Button as={Link} to="/diet" variant="outline-light" className="mb-4 rounded-pill">
                    &larr; Back to Diet Plans
                </Button>

                <Row>
                    <Col md={8}>
                        <div className="position-relative rounded-4 overflow-hidden mb-4" style={{ height: '400px' }}>
                            <img
                                src={diet.image}
                                alt={diet.title}
                                className="w-100 h-100 object-fit-cover"
                            />
                            <div className="position-absolute bottom-0 start-0 w-100 p-4" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
                                <Badge bg="success" className="mb-2">{diet.calories}</Badge>
                                <h1 className="fw-bold text-light">{diet.title}</h1>
                            </div>
                        </div>

                        <div className="glass-card p-4 mb-4">
                            <h3 className="text-gradient fw-bold mb-3">Preparation</h3>
                            <p className="text-light opacity-75">{diet.description}</p>

                            <h4 className="text-light fw-bold mt-4 mb-3">Instructions</h4>
                            <ListGroup variant="flush" className="bg-transparent">
                                {instructions.map((step, idx) => (
                                    <ListGroup.Item key={idx} className="bg-transparent text-light border-secondary">
                                        <span className="fw-bold text-info me-3">{idx + 1}.</span>
                                        {step}
                                    </ListGroup.Item>
                                ))}
                            </ListGroup>
                        </div>
                    </Col>

                    <Col md={4}>
                        <div className="glass-card p-4 mb-4">
                            <h4 className="text-light fw-bold mb-3">Info</h4>
                            <div className="mb-3">
                                {tags.map((tag, idx) => (
                                    <Badge key={idx} bg="secondary" className="me-2 mb-2">{tag}</Badge>
                                ))}
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-secondary">Prep Time</span>
                                <span className="text-light fw-bold"><i className="bi bi-clock me-1"></i> {diet.time}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-secondary">Category</span>
                                <span className="text-light fw-bold">{diet.category}</span>
                            </div>
                        </div>

                        <div className="glass-card p-4">
                            <h4 className="text-light fw-bold mb-3">Ingredients</h4>
                            <ul className="text-light opacity-75 list-unstyled">
                                {ingredients.map((item, idx) => (
                                    <li key={idx} className="mb-2 border-bottom border-secondary pb-2">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default DietDetails;
