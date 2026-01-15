import { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, ListGroup, Modal, Tab, Tabs, Accordion, Badge } from 'react-bootstrap';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';

const TaskList = () => {
    const { tasks, addTask, updateTask, deleteTask, masterTaskLibrary } = useData();
    const { user } = useAuth();
    const [newTask, setNewTask] = useState("");
    const [showLibrary, setShowLibrary] = useState(false);

    // Filter tasks for current user
    // Fallback: if user has no ID (legacy login), match by name. 
    // Ideally user.id matches task.patientId
    const myTasks = tasks.filter(t =>
        (user?.id && t.patientId === user.id) ||
        (user?.name && t.patientName === user.name)
    );

    const handleAddTask = (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        addNewTask(newTask, "Personal", "One-time");
        setNewTask("");
    };

    const addNewTask = (taskTitle, group, frequency) => {
        const taskObj = {
            id: Date.now(),
            patientId: user?.id || 0,
            patientName: user?.name || "User",
            task: taskTitle,
            group: group,
            frequency: frequency,
            assignedDate: new Date().toISOString().split('T')[0],
            status: "Pending"
        };
        addTask(taskObj);
    };

    const toggleTask = (task) => {
        const updatedStatus = task.status === "Completed" ? "Pending" : "Completed";
        updateTask({ ...task, status: updatedStatus });
    };

    const handleAddFromLibrary = (task, pillar) => {
        addNewTask(task.title, pillar, task.frequency);
        // Optional: Close modal or keep open for multiple adds
        // setShowLibrary(false); 
        alert(`Added "${task.title}" to your tasks!`);
    };

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh' }}>
            <Container>
                <div className="text-center mb-5">
                    <h2 className="display-4 fw-bold text-gradient">My Fitness Tasks</h2>
                    <p className="lead text-light opacity-75">Stay consistent with your daily goals</p>
                </div>

                <Row className="justify-content-center">
                    <Col md={8}>
                        <Card className="glass-card border-0 p-4">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h4 className="text-light fw-bold m-0">Today's Tasks</h4>
                                <Button
                                    variant="outline-info"
                                    className="rounded-pill px-3"
                                    onClick={() => setShowLibrary(true)}
                                >
                                    <i className="bi bi-collection me-2"></i> Browse Library
                                </Button>
                            </div>

                            <Form onSubmit={handleAddTask} className="mb-4">
                                <div className="d-flex gap-2">
                                    <Form.Control
                                        type="text"
                                        placeholder="Add a custom task..."
                                        className="bg-transparent text-light border-secondary"
                                        value={newTask}
                                        onChange={(e) => setNewTask(e.target.value)}
                                        autoComplete="off"
                                    />
                                    <Button
                                        type="submit"
                                        className="btn-primary-custom px-4"
                                    >
                                        <i className="bi bi-plus-lg"></i>
                                    </Button>
                                </div>
                            </Form>

                            <ListGroup variant="flush" className="bg-transparent">
                                {myTasks.length > 0 ? (
                                    myTasks.map(task => (
                                        <ListGroup.Item key={task.id} className="bg-transparent text-light border-secondary d-flex justify-content-between align-items-center mb-2 rounded bg-opacity-10 bg-white">
                                            <div className="d-flex align-items-center gap-3">
                                                <div
                                                    className={`rounded-circle border ${task.status === 'Completed' ? 'bg-success border-success' : 'border-secondary'}`}
                                                    style={{ width: '24px', height: '24px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: '24px' }}
                                                    onClick={() => toggleTask(task)}
                                                >
                                                    {task.status === 'Completed' && <i className="bi bi-check text-white"></i>}
                                                </div>
                                                <div>
                                                    <span className={`d-block ${task.status === 'Completed' ? 'text-secondary text-decoration-line-through' : ''}`}>
                                                        {task.task}
                                                    </span>
                                                    <small className="text-secondary opacity-75" style={{ fontSize: '0.75rem' }}>
                                                        {task.group} • {task.frequency}
                                                    </small>
                                                </div>
                                            </div>
                                            <Button variant="link" className="text-danger p-0 ms-2" onClick={() => deleteTask(task.id)}>
                                                <i className="bi bi-trash"></i>
                                            </Button>
                                        </ListGroup.Item>
                                    ))
                                ) : (
                                    <div className="text-center text-secondary py-4">No tasks for today. Add one above!</div>
                                )}
                            </ListGroup>
                        </Card>
                    </Col>
                </Row>

                {/* Library Modal */}
                <Modal show={showLibrary} onHide={() => setShowLibrary(false)} size="lg" centered contentClassName="glass-card text-light border-secondary">
                    <Modal.Header closeButton closeVariant="white" className="border-secondary border-opacity-25">
                        <Modal.Title className="fw-bold">Task Library</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Tabs defaultActiveKey="Physical" className="custom-tabs mb-4 px-2" justify>
                            {Object.entries(masterTaskLibrary).map(([pillar, categories]) => (
                                <Tab eventKey={pillar} title={pillar} key={pillar}>
                                    <Accordion flush className="bg-transparent">
                                        {Object.entries(categories).map(([category, items], idx) => (
                                            <Accordion.Item eventKey={idx.toString()} key={idx} className="bg-transparent border-secondary border-opacity-25">
                                                <Accordion.Header className="bg-transparent text-light">
                                                    <span className="fw-bold text-light">{category}</span>
                                                </Accordion.Header>
                                                <Accordion.Body className="text-light">
                                                    <ListGroup variant="flush">
                                                        {items.map(item => (
                                                            <ListGroup.Item key={item.id} className="bg-transparent text-light border-secondary border-opacity-10 d-flex justify-content-between align-items-center px-0">
                                                                <div>
                                                                    <div className="fw-medium">{item.title}</div>
                                                                    <small className="text-secondary">{item.duration} • {item.frequency}</small>
                                                                </div>
                                                                <Button
                                                                    variant="outline-success"
                                                                    size="sm"
                                                                    className="rounded-pill"
                                                                    onClick={() => handleAddFromLibrary(item, pillar)}
                                                                >
                                                                    Add
                                                                </Button>
                                                            </ListGroup.Item>
                                                        ))}
                                                    </ListGroup>
                                                </Accordion.Body>
                                            </Accordion.Item>
                                        ))}
                                    </Accordion>
                                </Tab>
                            ))}
                        </Tabs>
                    </Modal.Body>
                </Modal>
            </Container>
        </div>
    );
};

export default TaskList;
