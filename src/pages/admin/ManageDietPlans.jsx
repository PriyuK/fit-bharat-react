import { useState } from 'react';
import { Row, Col, Card, Badge, Button, Form, InputGroup, Modal } from 'react-bootstrap';
import { useData } from '../../context/DataContext';
import AdminLayout from './AdminLayout';

const ManageDietPlans = () => {
    const { dietPlans, addDietPlan, updateDietPlan, deleteDietPlan } = useData();
    const [showModal, setShowModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        id: null,
        title: '',
        category: 'Protien High',
        calories: '400 kcal',
        time: '20 min',
        description: '',
        ingredients: '',
        instructions: '',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60'
    });

    const handleShowAdd = () => {
        setFormData({
            id: null,
            title: '',
            category: 'Protien High',
            calories: '400 kcal',
            time: '20 min',
            description: '',
            ingredients: '',
            instructions: '',
            image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60'
        });
        setIsEditing(false);
        setShowModal(true);
    };

    const handleShowEdit = (diet) => {
        setFormData(diet);
        setIsEditing(true);
        setShowModal(true);
    };

    const handleSaveDiet = () => {
        if (isEditing) {
            updateDietPlan(formData);
        } else {
            const id = dietPlans.length > 0 ? Math.max(...dietPlans.map(d => d.id)) + 1 : 1;
            addDietPlan({ ...formData, id });
        }
        setShowModal(false);
    };

    const handleDelete = (id, title) => {
        if (window.confirm(`Are you sure you want to delete ${title}?`)) {
            deleteDietPlan(id);
        }
    };

    const filteredPlans = dietPlans.filter(d => d.title.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <AdminLayout>
            <div className="d-flex flex-column h-100">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 className="text-light fw-bold fs-3" style={{ fontFamily: '"Outfit", sans-serif' }}>Nutrition Plans</h2>
                        <p className="text-secondary small mb-0">Manage diet and recipes.</p>
                    </div>
                    <Button variant="success" className="btn-success rounded-pill px-4 shadow-lg fw-bold" onClick={handleShowAdd}>
                        <i className="bi bi-plus-lg me-2"></i> Add Meal Plan
                    </Button>
                </div>

                <div className="mb-4">
                    <InputGroup className="glass-card border-0 rounded-pill overflow-hidden" style={{ maxWidth: '400px' }}>
                        <InputGroup.Text className="bg-transparent border-0 text-secondary ps-4">
                            <i className="bi bi-search"></i>
                        </InputGroup.Text>
                        <Form.Control
                            placeholder="Find a meal plan..."
                            className="bg-transparent text-light border-0 shadow-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </InputGroup>
                </div>

                <div className="row g-4 overflow-auto pb-4 custom-scrollbar">
                    {filteredPlans.map(diet => (
                        <div key={diet.id} className="col-xl-3 col-lg-4 col-md-6">
                            <div className="glass-card border-0 h-100 overflow-hidden position-relative group-hover-action hover-transform" style={{ borderRadius: '24px' }}>
                                <div className="position-relative">
                                    <img src={diet.image} alt={diet.title} className="w-100 object-fit-cover" style={{ height: '180px' }} />
                                    <div className="position-absolute bottom-0 start-0 w-100 p-3" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)' }}>
                                        <Badge bg="success" className="me-2 rounded-pill px-2">{diet.calories}</Badge>
                                        <Badge bg="light" className="text-dark rounded-pill px-2 opacity-75">{diet.time}</Badge>
                                    </div>

                                    <div className="position-absolute top-0 end-0 m-3 group-hover-visible transition-all">
                                        <Button variant="danger" size="sm" className="rounded-circle shadow-sm me-2" onClick={() => handleDelete(diet.id, diet.title)}>
                                            <i className="bi bi-trash-fill"></i>
                                        </Button>
                                        <Button variant="light" size="sm" className="rounded-circle shadow-sm text-dark" onClick={() => handleShowEdit(diet)}>
                                            <i className="bi bi-pencil-fill"></i>
                                        </Button>
                                    </div>
                                </div>

                                <div className="p-4 pt-3">
                                    <small className="text-success fw-bold text-uppercase x-small letter-spacing-1">{diet.category}</small>
                                    <h5 className="fw-bold text-light mt-1 mb-2">{diet.title}</h5>
                                    <p className="text-secondary small opacity-75 text-truncate" style={{ maxWidth: '100%' }}>
                                        {diet.description || 'Delicious and healthy meal option.'}
                                    </p>

                                    <Button variant="outline-light" size="sm" className="w-100 rounded-pill mt-2 opacity-50 hover-opacity-100 border-secondary" onClick={() => handleShowEdit(diet)}>
                                        Edit Details <i className="bi bi-pencil-square ms-1"></i>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {filteredPlans.length === 0 && (
                        <div className="col-12 text-center py-5 text-secondary opacity-50">
                            <i className="bi bi-egg-fried fs-1 mb-3 d-block"></i>
                            <p>No meal plans found.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Add/Edit Diet Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)} centered dialogClassName="glass-modal">
                <div className="glass-card border-secondary border-opacity-25 text-light">
                    <Modal.Header closeButton closeVariant="white" className="border-bottom border-secondary border-opacity-25">
                        <Modal.Title className="fw-bold">{isEditing ? 'Edit Recipe' : 'New Recipe'}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body className="p-4">
                        <Form>
                            <Form.Group className="mb-3">
                                <Form.Label className="text-secondary small text-uppercase fw-bold">Recipe Title</Form.Label>
                                <Form.Control type="text" placeholder="e.g. Quinoa Salad" className="bg-dark text-light border-secondary p-3 rounded-3" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                            </Form.Group>
                            <Row>
                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label className="text-secondary small text-uppercase fw-bold">Category</Form.Label>
                                        <Form.Select className="bg-dark text-light border-secondary p-3 rounded-3" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
                                            <option>Protien High</option>
                                            <option>Keto</option>
                                            <option>Vegan</option>
                                            <option>Low Carb</option>
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label className="text-secondary small text-uppercase fw-bold">Calories</Form.Label>
                                        <Form.Control type="text" placeholder="e.g. 350 kcal" className="bg-dark text-light border-secondary p-3 rounded-3" value={formData.calories} onChange={(e) => setFormData({ ...formData, calories: e.target.value })} />
                                    </Form.Group>
                                </Col>
                            </Row>
                            <Form.Group className="mb-3">
                                <Form.Label className="text-secondary small text-uppercase fw-bold">Cooking Time</Form.Label>
                                <Form.Control type="text" placeholder="e.g. 20 min" className="bg-dark text-light border-secondary p-3 rounded-3" value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label className="text-secondary small text-uppercase fw-bold">Description</Form.Label>
                                <Form.Control as="textarea" rows={2} className="bg-dark text-light border-secondary p-3 rounded-3" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label className="text-secondary small text-uppercase fw-bold">Image URL</Form.Label>
                                <Form.Control type="text" placeholder="https://..." className="bg-dark text-light border-secondary p-3 rounded-3" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} />
                            </Form.Group>
                        </Form>
                    </Modal.Body>
                    <Modal.Footer className="border-top border-secondary border-opacity-25 p-3">
                        <Button variant="link" className="text-secondary text-decoration-none" onClick={() => setShowModal(false)}>Cancel</Button>
                        <Button variant="success" className="px-4 fw-bold" onClick={handleSaveDiet}>{isEditing ? 'Save Changes' : 'Publish Meal'}</Button>
                    </Modal.Footer>
                </div>
            </Modal>
        </AdminLayout>
    );
};

export default ManageDietPlans;
