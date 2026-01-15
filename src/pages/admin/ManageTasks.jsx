import { useState } from 'react';
import { Form, Button, Row, Col, Badge, Accordion, Modal } from 'react-bootstrap';
import AdminLayout from './AdminLayout';
import { useData } from '../../context/DataContext';

const ManageTasks = () => {
    // Access Global Data
    const { masterTaskLibrary, addToMasterLibrary, updateMasterTask, deleteFromMasterLibrary } = useData();

    // 4 Pillars Configuration
    const pillars = [
        { id: 'Physical', label: 'Physical', icon: 'bi-heart-pulse-fill', color: '#ef4444' },
        { id: 'Mental', label: 'Mental', icon: 'bi-puzzle-fill', color: '#3b82f6' },
        { id: 'Social', label: 'Social', icon: 'bi-people-fill', color: '#22c55e' },
        { id: 'Spiritual', label: 'Spiritual', icon: 'bi-sun-fill', color: '#f59e0b' }
    ];

    const [activePillar, setActivePillar] = useState('Physical');
    const [showModal, setShowModal] = useState(false);
    const [editingTask, setEditingTask] = useState(null); // Track task being edited

    // Form State
    const [taskForm, setTaskForm] = useState({
        subcategory: '',
        newSubcategory: '',
        title: '',
        duration: '',
        frequency: 'Daily'
    });

    const openAddModal = () => {
        setEditingTask(null);
        setTaskForm({ subcategory: '', newSubcategory: '', title: '', duration: '', frequency: 'Daily' });
        setShowModal(true);
    };

    const openEditModal = (task, category) => {
        setEditingTask({ ...task, originalCategory: category });
        setTaskForm({
            subcategory: category,
            newSubcategory: '',
            title: task.title,
            duration: task.duration,
            frequency: task.frequency
        });
        setShowModal(true);
    };

    const handleSaveTask = (e) => {
        e.preventDefault();

        const categoryKey = taskForm.subcategory === 'new' ? taskForm.newSubcategory : taskForm.subcategory;
        if (!categoryKey) return;

        if (editingTask) {
            // Update Logic
            const updatedTask = {
                ...editingTask,
                title: taskForm.title,
                duration: taskForm.duration,
                frequency: taskForm.frequency
            };

            // If category changed, we'd theoretically need to move it, but keeping it simple for now (edit in place)
            // or we could implement a move. For now assuming category doesn't change implicitly or we just update within category.
            // If user selected a different category, we should delete old and add new.

            if (editingTask.originalCategory !== categoryKey) {
                // Category changed: Delete old, Add new
                deleteFromMasterLibrary(activePillar, editingTask.originalCategory, editingTask.id);
                addToMasterLibrary(activePillar, categoryKey, updatedTask);
            } else {
                updateMasterTask(activePillar, categoryKey, updatedTask);
            }
            alert("Task updated successfully!");

        } else {
            // Add Logic
            const newTask = {
                id: Date.now(),
                title: taskForm.title,
                duration: taskForm.duration,
                frequency: taskForm.frequency
            };

            const success = addToMasterLibrary(activePillar, categoryKey, newTask);
            if (!success) {
                alert("Duplicate Task! A task with this name already exists in this category.");
                return;
            }
        }

        setShowModal(false);
        setTaskForm({ subcategory: '', newSubcategory: '', title: '', duration: '', frequency: 'Daily' });
        setEditingTask(null);
    };

    const handleDelete = (category, taskId) => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            deleteFromMasterLibrary(activePillar, category, taskId);
        }
    };

    return (
        <AdminLayout>
            <style>
                {`
                .premium-title {
                    background: linear-gradient(to right, #fff, #94a3b8);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    font-weight: 800;
                    letter-spacing: -0.02em;
                }
                .pillar-tab {
                    border: none;
                    transition: all 0.2s ease;
                }
                .glass-modal-content {
                    background: radial-gradient(circle at 0% 0%, var(--accent-glare) 0%, rgba(15, 23, 42, 0.95) 45%, rgba(15, 23, 42, 0.98) 100%) !important;
                    backdrop-filter: blur(20px) !important;
                    -webkit-backdrop-filter: blur(20px) !important;
                    border: 1px solid rgba(255, 255, 255, 0.1) !important;
                    box-shadow: 0 40px 80px -15px rgba(0, 0, 0, 0.8) !important;
                    border-radius: 20px !important;
                    overflow: hidden;
                }
                .glass-header {
                    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                    padding: 1.5rem 1.5rem 1rem;
                }
                .glass-input {
                    background: rgba(0, 0, 0, 0.6) !important;
                    border: 1px solid rgba(255, 255, 255, 0.08) !important;
                    color: #fff !important; /* Ensure input text is white */
                    border-radius: 12px !important;
                    padding: 0.8rem 1rem !important;
                    font-size: 0.95rem;
                }
                .glass-input::placeholder {
                    color: rgba(255, 255, 255, 0.4) !important; /* Lighter placeholder */
                }
                .glass-input:focus {
                    background: rgba(0, 0, 0, 0.8) !important;
                    border-color: var(--accent-color) !important;
                    box-shadow: 0 0 0 2px var(--accent-glare) !important;
                }
                .glass-label {
                    color: #94a3b8;
                    font-size: 0.75rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    margin-bottom: 0.5rem;
                    display: block;
                }
                .glass-btn-primary {
                    background: var(--accent-color) !important;
                    border: none !important;
                    border-radius: 12px !important;
                    color: white !important;
                    padding: 1rem !important;
                    font-weight: 700 !important;
                    letter-spacing: 0.5px;
                    transition: all 0.2s;
                }
                .glass-btn-primary:hover {
                    filter: brightness(1.1);
                    transform: translateY(-2px);
                    box-shadow: 0 10px 20px -5px var(--accent-glare);
                }
                .table-header-custom {
                    background: rgba(255, 255, 255, 0.08) !important;
                    border-bottom: 2px solid rgba(255, 255, 255, 0.1) !important;
                }
                .table-header-custom th {
                    color: #9ca3af !important;
                    font-weight: 700 !important;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    padding-top: 1.25rem;
                    padding-bottom: 1.25rem;
                }
                `}
            </style>

            <div className="d-flex flex-column position-relative p-4" style={{ height: '85vh', overflow: 'hidden' }}>

                {/* Dynamic Ambient Glow */}
                <div
                    className="position-absolute top-0 start-0 w-100 h-100 pointer-events-none"
                    style={{
                        zIndex: 0,
                        background: `radial-gradient(circle at 10% 20%, ${pillars.find(p => p.id === activePillar)?.color}15 0%, transparent 40%),
                                     radial-gradient(circle at 90% 80%, ${pillars.find(p => p.id === activePillar)?.color}10 0%, transparent 40%)`,
                        transition: 'background 0.5s ease'
                    }}
                />

                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-5 position-relative flex-shrink-0" style={{ zIndex: 1 }}>
                    <div>
                        <h2 className="premium-title fs-2 mb-2">Master Task Library</h2>
                        <p className="text-secondary mb-0">Define standard tasks and habits for each pillar.</p>
                    </div>
                    <Button
                        className="d-flex align-items-center gap-2 px-4 py-2 rounded-pill border-0 text-white shadow-lg transition-all"
                        style={{
                            background: pillars.find(p => p.id === activePillar)?.color,
                            boxShadow: `0 4px 15px -3px ${pillars.find(p => p.id === activePillar)?.color}60`
                        }}
                        onClick={openAddModal}
                    >
                        <i className="bi bi-plus-lg"></i>
                        <span>Add Task</span>
                    </Button>
                </div>

                {/* Pillar Tabs */}
                <div className="d-flex flex-wrap gap-3 mb-4 p-1 position-relative flex-shrink-0" style={{ zIndex: 1 }}>
                    {pillars.map((p, idx) => (
                        <div
                            key={p.id}
                            onClick={() => setActivePillar(p.id)}
                            className={`pillar-tab px-4 py-3 rounded-pill d-flex align-items-center justify-content-center gap-3 ${activePillar === p.id ? 'active' : ''}`}
                            style={{
                                cursor: 'pointer',
                                minWidth: '200px',
                                flex: '1 0 auto',
                                position: 'relative',
                                marginLeft: idx === 0 ? 0 : '-20px',
                                zIndex: activePillar === p.id ? 10 : 1,
                                background: activePillar === p.id ? p.color : 'transparent',
                                boxShadow: activePillar === p.id ? `0 10px 25px -5px ${p.color}80` : 'none',
                                color: activePillar === p.id ? '#fff' : '#64748b'
                            }}
                        >
                            <i className={`bi ${p.icon} fs-5`}></i>
                            <span className="fw-bold small letter-spacing-1">{p.label}</span>
                        </div>
                    ))}
                </div>

                {/* Main Content - Grouped Lists by Sub-Category */}
                <div className="flex-grow-1 position-relative overflow-y-auto overflow-x-hidden custom-scrollbar pb-4" style={{ zIndex: 1 }}>
                    <div className="d-flex flex-column gap-5">
                        {Object.entries(masterTaskLibrary[activePillar] || {}).map(([subcat, tasks]) => (
                            <div key={subcat}>
                                {/* Sub-Category Header */}
                                <div className="d-flex align-items-center gap-3 mb-3 px-3">
                                    <div className="d-flex align-items-center justify-content-center rounded-circle" style={{
                                        width: '32px', height: '32px',
                                        background: `${pillars.find(p => p.id === activePillar)?.color}20`,
                                        color: pillars.find(p => p.id === activePillar)?.color
                                    }}>
                                        <i className="bi bi-layers-half"></i>
                                    </div>
                                    <h5 className="text-white fw-bold mb-0 text-uppercase letter-spacing-1">{subcat}</h5>
                                    <div className="flex-grow-1" style={{ height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                                </div>

                                {/* Tasks Table for this Sub-Category */}
                                <div className="premium-card overflow-hidden" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                                    <div className="table-responsive">
                                        <table className="table table-borderless text-white mb-0" style={{ verticalAlign: 'middle' }}>
                                            <thead className="table-header-custom">
                                                <tr>
                                                    <th className="ps-4">Task Name</th>
                                                    <th>Duration</th>
                                                    <th>Frequency</th>
                                                    <th className="text-end pe-4">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {tasks.map(task => (
                                                    <tr key={task.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }} className="hover-bg-opacity-5 transition-all">
                                                        <td className="ps-4 py-3 fw-medium">
                                                            {task.title}
                                                        </td>
                                                        <td className="py-3 text-secondary">
                                                            <div className="d-flex align-items-center gap-2">
                                                                <i className="bi bi-clock opacity-50"></i>
                                                                {task.duration}
                                                            </div>
                                                        </td>
                                                        <td className="py-3">
                                                            <Badge bg="transparent" className="border border-secondary border-opacity-25 text-secondary fw-normal px-2">
                                                                {task.frequency}
                                                            </Badge>
                                                        </td>
                                                        <td className="text-end pe-4 py-3">
                                                            <div className="d-flex gap-2 justify-content-end">
                                                                <Button
                                                                    variant="link"
                                                                    className="text-info p-0 opacity-75 hover-opacity-100"
                                                                    onClick={() => openEditModal(task, subcat)}
                                                                >
                                                                    <i className="bi bi-pencil-square"></i>
                                                                </Button>
                                                                <Button
                                                                    variant="link"
                                                                    className="text-danger p-0 opacity-75 hover-opacity-100"
                                                                    onClick={() => handleDelete(subcat, task.id)}
                                                                >
                                                                    <i className="bi bi-trash"></i>
                                                                </Button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {Object.keys(masterTaskLibrary[activePillar] || {}).length === 0 && (
                        <div className="text-center py-5 text-secondary">
                            <i className="bi bi-folder-plus fs-1 mb-3 d-block opacity-25"></i>
                            <p>No categories found for {activePillar}. Create one to get started!</p>
                        </div>
                    )}
                </div>

            </div>

            {/* Create/Edit Task Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)} centered contentClassName="glass-modal-content" text="light"
                style={{
                    '--accent-color': pillars.find(p => p.id === activePillar)?.color,
                    '--accent-glare': `${pillars.find(p => p.id === activePillar)?.color}40`
                }}>
                <div className="glass-header d-flex justify-content-between align-items-center">
                    <h5 className="fw-bold mb-0 text-white">{editingTask ? 'Edit Task' : 'Add New Master Task'}</h5>
                    <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)} style={{ opacity: 1 }}></button>
                </div>
                <Modal.Body className="p-4">
                    <Form onSubmit={handleSaveTask}>
                        <Form.Group className="mb-4">
                            <Form.Label className="glass-label">Pillar</Form.Label>
                            <Form.Control type="text" value={activePillar} readOnly className="glass-input text-uppercase fw-bold" style={{ opacity: 0.7 }} />
                        </Form.Group>

                        <Form.Group className="mb-4">
                            <Form.Label className="glass-label">Sub-Category</Form.Label>
                            <Form.Select
                                className="glass-input mb-2"
                                value={taskForm.subcategory}
                                onChange={(e) => setTaskForm({ ...taskForm, subcategory: e.target.value })}
                                required
                            >
                                <option value="" className="bg-dark">Select Category...</option>
                                {Object.keys(masterTaskLibrary[activePillar] || {}).map(cat => (
                                    <option key={cat} value={cat} className="bg-dark">{cat}</option>
                                ))}
                                <option value="new" className="bg-dark text-info">+ Create New Category</option>
                            </Form.Select>

                            {taskForm.subcategory === 'new' && (
                                <Form.Control
                                    type="text"
                                    placeholder="Enter new category name..."
                                    className="glass-input mt-2"
                                    value={taskForm.newSubcategory}
                                    onChange={(e) => setTaskForm({ ...taskForm, newSubcategory: e.target.value })}
                                    required
                                    autoFocus
                                />
                            )}
                        </Form.Group>

                        <Form.Group className="mb-4">
                            <Form.Label className="glass-label">Task Title</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="e.g. 15 mins Meditation"
                                className="glass-input"
                                value={taskForm.title}
                                onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                                required
                            />
                        </Form.Group>

                        <div className="row g-3 mb-4">
                            <div className="col-6">
                                <Form.Group>
                                    <Form.Label className="glass-label">Duration</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="e.g. 10 mins"
                                        className="glass-input"
                                        value={taskForm.duration}
                                        onChange={(e) => setTaskForm({ ...taskForm, duration: e.target.value })}
                                    />
                                </Form.Group>
                            </div>
                            <div className="col-6">
                                <Form.Group>
                                    <Form.Label className="glass-label">Frequency</Form.Label>
                                    <Form.Select
                                        className="glass-input"
                                        value={taskForm.frequency}
                                        onChange={(e) => setTaskForm({ ...taskForm, frequency: e.target.value })}
                                    >
                                        <option value="Daily" className="bg-dark">Daily</option>
                                        <option value="Weekly" className="bg-dark">Weekly</option>
                                        <option value="Monthly" className="bg-dark">Monthly</option>
                                    </Form.Select>
                                </Form.Group>
                            </div>
                        </div>

                        <Button type="submit" className="w-100 glass-btn-primary py-3 mt-2">
                            {editingTask ? 'Update Task' : 'Add to Library'}
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </AdminLayout>
    );
};

export default ManageTasks;
