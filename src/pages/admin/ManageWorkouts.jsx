import { useState } from 'react';
import { Row, Col, Card, Badge, Button, Form, InputGroup, Modal } from 'react-bootstrap';
import { useData } from '../../context/DataContext';
import AdminLayout from './AdminLayout';

const ManageWorkouts = () => {
    const { workouts, addWorkout, updateWorkout, deleteWorkout } = useData();
    const [showModal, setShowModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        id: null,
        title: '',
        category: 'Strength',
        difficulty: 'Medium',
        duration: '30 min',
        description: '',
        exercises: '',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&auto=format&fit=crop&q=60'
    });

    const handleShowAdd = () => {
        setFormData({
            id: null,
            title: '',
            category: 'Strength',
            difficulty: 'Medium',
            duration: '30 min',
            description: '',
            exercises: '',
            image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&auto=format&fit=crop&q=60'
        });
        setIsEditing(false);
        setShowModal(true);
    };

    const handleShowEdit = (workout) => {
        setFormData(workout);
        setIsEditing(true);
        setShowModal(true);
    };

    const handleSaveWorkout = () => {
        if (isEditing) {
            updateWorkout(formData);
        } else {
            const id = workouts.length > 0 ? Math.max(...workouts.map(w => w.id)) + 1 : 1;
            addWorkout({ ...formData, id });
        }
        setShowModal(false);
    };

    const handleDelete = (id, title) => {
        if (window.confirm(`Are you sure you want to delete ${title}?`)) {
            deleteWorkout(id);
        }
    };

    const filteredWorkouts = workouts.filter(w => w.title.toLowerCase().includes(searchTerm.toLowerCase()));

    const getDifficultyColor = (diff) => {
        switch (diff) {
            case 'High': return 'danger';
            case 'Medium': return 'warning';
            default: return 'success';
        }
    };

    return (
        <AdminLayout>
            <div className="d-flex flex-column h-100">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 className="text-light fw-bold fs-3" style={{ fontFamily: '"Outfit", sans-serif' }}>Workout Library</h2>
                        <p className="text-secondary small mb-0">Curate fitness content.</p>
                    </div>
                    <Button variant="primary" className="btn-primary-custom rounded-pill px-4 shadow-lg text-white" onClick={handleShowAdd}>
                        <i className="bi bi-plus-lg me-2"></i> Add Workout
                    </Button>
                </div>

                <div className="mb-4">
                    <InputGroup className="glass-card border-0 rounded-pill overflow-hidden" style={{ maxWidth: '400px' }}>
                        <InputGroup.Text className="bg-transparent border-0 text-secondary ps-4">
                            <i className="bi bi-search"></i>
                        </InputGroup.Text>
                        <Form.Control
                            placeholder="Search workouts..."
                            className="bg-transparent text-light border-0 shadow-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </InputGroup>
                </div>

                <div className="row g-4 overflow-auto pb-4 custom-scrollbar">
                    {filteredWorkouts.map(workout => (
                        <div key={workout.id} className="col-xl-3 col-lg-4 col-md-6">
                            <div className="glass-card border-0 h-100 overflow-hidden position-relative group-hover-action hover-transform" style={{ borderRadius: '20px' }}>
                                {/* Image Overlay */}
                                <div className="position-relative" style={{ height: '160px' }}>
                                    <img src={workout.image} alt={workout.title} className="w-100 h-100 object-fit-cover" />
                                    <div className="position-absolute top-0 start-0 w-100 h-100"
                                        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.8))' }}></div>

                                    <div className="position-absolute top-0 end-0 m-3 group-hover-visible transition-all">
                                        <Button variant="danger" size="sm" className="rounded-circle shadow-sm me-2" onClick={() => handleDelete(workout.id, workout.title)}>
                                            <i className="bi bi-trash-fill"></i>
                                        </Button>
                                        <Button variant="light" size="sm" className="rounded-circle shadow-sm" onClick={() => handleShowEdit(workout)}>
                                            <i className="bi bi-pencil-fill"></i>
                                        </Button>
                                    </div>

                                    <div className="position-absolute bottom-0 start-0 p-3 w-100">
                                        <Badge bg="light" className="text-dark mb-2 opacity-75">{workout.category}</Badge>
                                        <h5 className="fw-bold text-light mb-0 text-truncate">{workout.title}</h5>
                                    </div>
                                </div>

                                <div className="p-3">
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <div className="d-flex align-items-center text-secondary small">
                                            <i className="bi bi-clock me-2"></i>
                                            {workout.duration}
                                        </div>
                                        <Badge bg={getDifficultyColor(workout.difficulty)} className="text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '1px' }}>
                                            {workout.difficulty}
                                        </Badge>
                                    </div>
                                    <p className="text-secondary small mb-0 text-truncate opacity-75">
                                        {workout.description || 'No description provided.'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                    {filteredWorkouts.length === 0 && (
                        <div className="col-12 text-center py-5 text-secondary opacity-50">
                            <i className="bi bi-search fs-1 mb-3 d-block"></i>
                            <p>No workouts found.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Add/Edit Workout Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)} centered dialogClassName="glass-modal">
                <div className="glass-card border-secondary border-opacity-25 text-light">
                    <Modal.Header closeButton closeVariant="white" className="border-bottom border-secondary border-opacity-25">
                        <Modal.Title className="fw-bold">{isEditing ? 'Edit Workout' : 'Create Workout'}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body className="p-4">
                        <Form>
                            <Form.Group className="mb-3">
                                <Form.Label className="text-secondary small text-uppercase fw-bold">Title</Form.Label>
                                <Form.Control type="text" placeholder="e.g. HIIT Blast" className="bg-dark text-light border-secondary p-3 rounded-3" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                            </Form.Group>
                            <Row>
                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label className="text-secondary small text-uppercase fw-bold">Category</Form.Label>
                                        <Form.Select className="bg-dark text-light border-secondary p-3 rounded-3" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
                                            <option>Strength</option>
                                            <option>Cardio</option>
                                            <option>Yoga</option>
                                            <option>Pilates</option>
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label className="text-secondary small text-uppercase fw-bold">Difficulty</Form.Label>
                                        <Form.Select className="bg-dark text-light border-secondary p-3 rounded-3" value={formData.difficulty} onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}>
                                            <option>Beginner</option>
                                            <option>Medium</option>
                                            <option>High</option>
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                            </Row>
                            <Form.Group className="mb-3">
                                <Form.Label className="text-secondary small text-uppercase fw-bold">Duration</Form.Label>
                                <Form.Control type="text" placeholder="e.g. 45 min" className="bg-dark text-light border-secondary p-3 rounded-3" value={formData.duration} onChange={(e) => setFormData({ ...formData, duration: e.target.value })} />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label className="text-secondary small text-uppercase fw-bold">Description</Form.Label>
                                <Form.Control as="textarea" rows={3} placeholder="Brief description..." className="bg-dark text-light border-secondary p-3 rounded-3" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label className="text-secondary small text-uppercase fw-bold">Image URL</Form.Label>
                                <Form.Control type="text" placeholder="https://..." className="bg-dark text-light border-secondary p-3 rounded-3" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} />
                            </Form.Group>
                        </Form>
                    </Modal.Body>
                    <Modal.Footer className="border-top border-secondary border-opacity-25 p-3">
                        <Button variant="link" className="text-secondary text-decoration-none" onClick={() => setShowModal(false)}>Cancel</Button>
                        <Button variant="primary" className="btn-primary-custom px-4 fw-bold" onClick={handleSaveWorkout}>{isEditing ? 'Save Changes' : 'Add Workout'}</Button>
                    </Modal.Footer>
                </div>
            </Modal>
        </AdminLayout>
    );
};

export default ManageWorkouts;
