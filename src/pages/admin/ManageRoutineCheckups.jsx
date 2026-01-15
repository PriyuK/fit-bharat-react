import { useState, useEffect } from 'react';
import { Row, Col, Card, Badge, Button, Table, Modal, Form, Nav, Tab, InputGroup } from 'react-bootstrap';
import AdminLayout from './AdminLayout';
import { useData } from '../../context/DataContext';
import { checkupGuidelines as initialGuidelines } from '../../data/checkupGuidelines';

const ManageRoutineCheckups = () => {
    // Global state from DataContext
    const { checkupGuidelines: guidelines, updateCheckupGuidelines: setGuidelines } = useData();
    const [activePillar, setActivePillar] = useState('physical');

    // Modal states
    const [showProtocolModal, setShowProtocolModal] = useState(false);
    const [editingItem, setEditingItem] = useState(null); // { type, category, index, item }

    // Form states for Protocol
    const [protocolForm, setProtocolForm] = useState({
        type: 'Condition Specific',
        category: '', // For Condition Specific
        range: '', // For Age Based
        gender: 'Both', // For Age Based
        condition: '', // For Condition Specific
        tests: '',
        frequency: ''
    });

    const pillars = [
        { id: 'physical', label: 'Physical', icon: 'bi-heart-pulse-fill', color: '#ef4444' },
        { id: 'mental', label: 'Mental', icon: 'bi-puzzle-fill', color: '#3b82f6' },
        { id: 'social', label: 'Social', icon: 'bi-people-fill', color: '#22c55e' },
        { id: 'spiritual', label: 'Spiritual', icon: 'bi-sun-fill', color: '#f59e0b' }
    ];

    const handleAddProtocol = () => {
        setEditingItem(null);
        setProtocolForm({
            type: 'Condition Specific',
            category: '',
            range: '',
            gender: 'Both',
            condition: '',
            tests: '',
            frequency: ''
        });
        setShowProtocolModal(true);
    };

    const handleEdit = (type, category, index, item) => {
        setEditingItem({ type, category, index });
        if (type === 'Condition Specific') {
            setProtocolForm({
                type: 'Condition Specific',
                category: category,
                range: '',
                gender: 'Both',
                condition: item.condition,
                tests: item.tests,
                frequency: item.frequency
            });
        } else {
            // Age Based
            setProtocolForm({
                type: 'Age/General Based',
                category: '',
                range: item.range,
                gender: item.gender,
                condition: '', // N/A
                tests: item.tests,
                frequency: item.frequency
            });
        }
        setShowProtocolModal(true);
    };

    const handleDelete = (type, category, index) => {
        if (!window.confirm("Are you sure you want to delete this protocol?")) return;

        const updatedGuidelines = { ...guidelines };
        const pillar = updatedGuidelines[activePillar];

        if (type === 'Condition Specific') {
            pillar.conditions[category].splice(index, 1);
            // Clean up empty category
            if (pillar.conditions[category].length === 0) {
                delete pillar.conditions[category];
            }
        } else {
            // Age Based
            pillar.ageBased.splice(index, 1);
        }
        setGuidelines(updatedGuidelines);
    };

    const handleSaveProtocol = () => {
        // Deep copy to ensure we don't mutate state directly and to avoid reference issues
        const updatedGuidelines = JSON.parse(JSON.stringify(guidelines));
        const pillar = updatedGuidelines[activePillar];

        const isConditionSpecific = protocolForm.type === 'Condition Specific';

        // Construct the new item object
        let newItem;
        if (isConditionSpecific) {
            newItem = {
                condition: protocolForm.condition,
                tests: protocolForm.tests,
                frequency: protocolForm.frequency
            };
        } else {
            newItem = {
                range: protocolForm.range,
                gender: protocolForm.gender,
                tests: protocolForm.tests,
                frequency: protocolForm.frequency
            };
        }

        if (editingItem) {
            // Check if we are keeping the item in the same "List" (same Type and same Category)
            const sameType = editingItem.type === protocolForm.type;
            const sameCategory = isConditionSpecific ? (editingItem.category === protocolForm.category) : true;

            if (sameType && sameCategory) {
                // UPDATE IN PLACE - Preserves order
                if (isConditionSpecific) {
                    if (pillar.conditions[editingItem.category]) {
                        pillar.conditions[editingItem.category][editingItem.index] = newItem;
                    }
                } else {
                    pillar.ageBased[editingItem.index] = newItem;
                }
            } else {
                // MOVE ITEM (Remove Old + Add New)

                // 1. Remove Old
                if (editingItem.type === 'Condition Specific') {
                    const oldCatList = pillar.conditions[editingItem.category];
                    if (oldCatList) {
                        oldCatList.splice(editingItem.index, 1);
                        if (oldCatList.length === 0) delete pillar.conditions[editingItem.category];
                    }
                } else {
                    pillar.ageBased.splice(editingItem.index, 1);
                }

                // 2. Add New (technically 'inserting' the updated version)
                if (isConditionSpecific) {
                    const cat = protocolForm.category === 'NEW' ? 'New Category' : protocolForm.category;
                    if (!pillar.conditions[cat]) pillar.conditions[cat] = [];
                    pillar.conditions[cat].push(newItem);
                } else {
                    pillar.ageBased.push(newItem);
                }
            }
        } else {
            // NEW CREATION
            if (isConditionSpecific) {
                const cat = protocolForm.category === 'NEW' ? 'New Category' : protocolForm.category;
                if (!pillar.conditions[cat]) pillar.conditions[cat] = [];
                pillar.conditions[cat].push(newItem);
            } else {
                pillar.ageBased.push(newItem);
            }
        }

        setGuidelines(updatedGuidelines);
        setShowProtocolModal(false);
    };

    return (
        <AdminLayout>
            <style>
                {`
                :root {
                    --card-bg: #1e293b;
                    --card-border: rgba(255, 255, 255, 0.05);
                    --text-primary: #f1f5f9;
                    --text-secondary: #94a3b8;
                    --brand-primary: #3b82f6;
                    --brand-secondary: #06b6d4;
                }

                .premium-title {
                    background: linear-gradient(to right, #fff, #94a3b8);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    font-weight: 800;
                    letter-spacing: -0.02em;
                }

                .premium-card {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 20px;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
                    transition: transform 0.2s ease, box-shadow 0.2s ease;
                    overflow: hidden;
                }
                
                .premium-card:hover {
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.2), 0 4px 6px -2px rgba(0, 0, 0, 0.1);
                    border-color: rgba(255, 255, 255, 0.1);
                }

                /* Minimal Pillar Tabs */
                .pillar-tab {
                    border: none;
                    transition: all 0.2s ease;
                }

                .pillar-tab:hover {
                    background: rgba(255, 255, 255, 0.05);
                    transform: translateY(-2px);
                }

                .pillar-tab.active {
                    background: var(--card-bg);
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
                }

                /* Table Styling */
                .clean-table {
                    width: 100%;
                }
                
                .clean-table thead th {
                    text-transform: uppercase;
                    font-size: 0.7rem;
                    letter-spacing: 0.1em;
                    color: var(--text-secondary);
                    font-weight: 700;
                    padding: 1.5rem;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                    background: rgba(0, 0, 0, 0.1);
                }

                .clean-table tbody td {
                    padding: 1.5rem;
                    vertical-align: middle;
                    color: var(--text-primary);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.02);
                    font-size: 0.95rem;
                }

                .clean-table tbody tr:last-child td {
                    border-bottom: none;
                }

                .clean-table tbody tr:hover td {
                    background: rgba(255, 255, 255, 0.02);
                }

                .tag-badge {
                    background: rgba(59, 130, 246, 0.1);
                    color: #60a5fa;
                    padding: 6px 16px;
                    border-radius: 50px;
                    font-size: 0.75rem;
                    font-weight: 700;
                    letter-spacing: 0.02em;
                    border: 1px solid rgba(59, 130, 246, 0.2);
                }

                /* Custom Scrollbar specifically for this page */
                ::-webkit-scrollbar {
                    width: 6px;
                    height: 6px;
                }
                ::-webkit-scrollbar-track {
                    background: transparent;
                }
                ::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 3px;
                }

                /* PRO Glass Modal Styles */
                .glass-modal-content {
                    background: rgba(212, 199, 199, 0.05) !important; /* Reduced opacity */
                    backdrop-filter: blur(16px) saturate(180%) !important; /* Reduced blur */
                    -webkit-backdrop-filter: blur(16px) saturate(180%) !important;
                    border: 1px solid rgba(255, 255, 255, 0.15) !important;
                    box-shadow: 0 40px 80px -15px rgba(0, 0, 0, 0.8) !important;
                    border-radius: 24px !important;
                }

                .glass-header {
                    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                    padding: 1.5rem 1.5rem 1rem;
                }

                .glass-input {
                    background: rgba(0, 0, 0, 0.25) !important;
                    border: 1px solid rgba(255, 255, 255, 0.1) !important;
                    color: #fff !important;
                    border-radius: 12px !important;
                    padding: 0.8rem 1rem !important;
                    font-size: 0.95rem;
                    transition: all 0.2s ease;
                }

                .glass-input:focus {
                    background: rgba(0, 0, 0, 0.4) !important;
                    border-color: var(--accent-color) !important;
                    box-shadow: 0 0 0 4px var(--accent-color-glow) !important;
                }

                .glass-label {
                    color: #94a3b8;
                    font-size: 0.75rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    margin-bottom: 0.5rem;
                }

                .glass-btn-primary {
                    background: var(--accent-color) !important;
                    border: none !important;
                    border-radius: 12px !important;
                    color: white !important;
                    padding: 1rem !important;
                    font-weight: 700 !important;
                    letter-spacing: 0.02em;
                    transition: all 0.2s;
                }

                .glass-btn-primary:hover {
                    filter: brightness(1.1);
                    transform: translateY(-1px);
                    box-shadow: 0 10px 25px -5px var(--accent-color-glow);
                }
                `}
            </style>

            <div className="d-flex flex-column position-relative p-4" style={{ height: '85vh', overflow: 'hidden' }}>

                {/* Dynamic Ambient Background Glow */}
                <div
                    className="position-absolute top-0 start-0 w-100 h-100 pointer-events-none"
                    style={{
                        zIndex: 0,
                        background: `radial-gradient(circle at 10% 20%, ${pillars.find(p => p.id === activePillar)?.color}15 0%, transparent 40%),
                                     radial-gradient(circle at 90% 80%, ${pillars.find(p => p.id === activePillar)?.color}10 0%, transparent 40%)`,
                        transition: 'background 0.5s ease'
                    }}
                />

                {/* Header Section */}
                <div className="d-flex justify-content-between align-items-center mb-5 position-relative flex-shrink-0" style={{ zIndex: 1 }}>
                    <div>
                        <h2 className="premium-title fs-2 mb-2">Routine Checkup</h2>
                        {/* Breadcrumb removed */}
                    </div>
                    <div className="d-flex gap-3">
                        <Button
                            className="d-flex align-items-center gap-2 px-4 py-2 rounded-pill border-0 text-white shadow-lg transition-all"
                            style={{
                                background: pillars.find(p => p.id === activePillar)?.color,
                                boxShadow: `0 4px 15px -3px ${pillars.find(p => p.id === activePillar)?.color}60`
                            }}
                            onClick={handleAddProtocol}
                        >
                            <i className="bi bi-plus-circle"></i>
                            <span>New Protocol</span>
                        </Button>
                    </div>
                </div>

                {/* Pillars Navigation - Minimal High-Width Pills */}
                <div className="d-flex flex-wrap gap-3 mb-4 p-1 position-relative flex-shrink-0" style={{ zIndex: 1 }}>
                    {pillars.map((p, idx) => (
                        <div
                            key={p.id}
                            onClick={() => setActivePillar(p.id)}
                            className={`pillar-tab px-4 py-3 rounded-pill d-flex align-items-center justify-content-center gap-3 ${activePillar === p.id ? 'active' : ''}`}
                            style={{
                                cursor: 'pointer',
                                minWidth: '240px',
                                flex: '1 0 auto',
                                position: 'relative',
                                marginLeft: idx === 0 ? 0 : '-35px',
                                zIndex: activePillar === p.id ? 10 : 1,
                                background: activePillar === p.id ? p.color : 'transparent',
                                boxShadow: activePillar === p.id ? `0 10px 25px -5px ${p.color}80` : 'none',
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                            }}
                        >
                            <div
                                className="d-flex align-items-center justify-content-center rounded-circle transition-all"
                                style={{
                                    width: '42px', height: '42px',
                                    background: activePillar === p.id ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.05)',
                                    color: '#fff',
                                    fontSize: '1.2rem'
                                }}
                            >
                                <i className={`bi ${p.icon}`}></i>
                            </div>
                            <div className="d-flex flex-column justify-content-center align-items-center text-center">
                                <span className="fw-bold text-white" style={{ letterSpacing: '0.05em', fontSize: '0.9rem' }}>{p.label.toUpperCase()}</span>
                                <span className={`text-white ${activePillar === p.id ? 'text-opacity-90' : 'text-opacity-50'}`} style={{ fontSize: '0.65rem', marginTop: '2px' }}>
                                    {Object.keys(guidelines[p.id].conditions).length} PROTOCOLS
                                </span>
                            </div>

                            {activePillar === p.id && (
                                <i className="bi bi-check-circle-fill ms-auto" style={{ color: '#fff', fontSize: '1.2rem' }}></i>
                            )}
                        </div>
                    ))}
                </div>

                {/* Main Content Area - Dark Glass Theme */}
                <div className="flex-grow-1 position-relative overflow-y-auto overflow-x-hidden custom-scrollbar" style={{ zIndex: 1, paddingBottom: '2rem' }}>
                    <Row className="g-4">
                        <Col lg={8}>
                            {Object.entries(guidelines[activePillar].conditions).map(([category, items]) => (
                                <div key={category} className="premium-card mb-4" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div className="px-4 py-3 d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="rounded-circle d-flex align-items-center justify-content-center"
                                                style={{ width: 36, height: 36, background: `${pillars.find(p => p.id === activePillar)?.color}20`, color: pillars.find(p => p.id === activePillar)?.color }}>
                                                <i className="bi bi-layers-fill small"></i>
                                            </div>
                                            <h6 className="fw-bold mb-0 text-white letter-spacing-1">{category.toUpperCase()}</h6>
                                        </div>
                                        <Badge bg="dark" className="border border-secondary border-opacity-25 text-secondary fw-normal px-3">{items.length} Conditions</Badge>
                                    </div>
                                    <div className="table-responsive">
                                        <Table className="mb-0" style={{ '--bs-table-bg': 'transparent', '--bs-table-color': '#94a3b8' }}>
                                            <thead style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.01)' }}>
                                                <tr>
                                                    <th className="px-4 py-3 text-secondary text-uppercase x-small font-monospace" style={{ fontSize: '0.7em', letterSpacing: '0.1em' }}>Condition Check</th>
                                                    <th className="px-4 py-3 text-secondary text-uppercase x-small font-monospace" style={{ fontSize: '0.7em', letterSpacing: '0.1em' }}>Diagnostic Tests</th>
                                                    <th className="px-4 py-3 text-end text-secondary text-uppercase x-small font-monospace" style={{ fontSize: '0.7em', letterSpacing: '0.1em' }}>Frequency</th>
                                                    <th className="px-4 py-3 text-end text-secondary text-uppercase x-small font-monospace" style={{ width: '100px', fontSize: '0.7em', letterSpacing: '0.1em' }}>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {items.map((item, idx) => (
                                                    <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                                                        <td className="px-4 py-3 fw-medium text-white">{item.condition}</td>
                                                        <td className="px-4 py-3 text-secondary">{item.tests}</td>
                                                        <td className="px-4 py-3 text-end">
                                                            <span className="badge rounded-pill fw-normal"
                                                                style={{
                                                                    background: `${pillars.find(p => p.id === activePillar)?.color}15`,
                                                                    color: pillars.find(p => p.id === activePillar)?.color,
                                                                    border: `1px solid ${pillars.find(p => p.id === activePillar)?.color}30`
                                                                }}>
                                                                {item.frequency}
                                                            </span>
                                                        </td>
                                                        <td className="px-4 py-3 text-end">
                                                            <div className="d-flex justify-content-end gap-2">
                                                                <i className="bi bi-pencil-square text-secondary opacity-75 hover-opacity-100 cursor-pointer" onClick={() => handleEdit('Condition Specific', category, idx, item)}></i>
                                                                <i className="bi bi-trash text-danger opacity-75 hover-opacity-100 cursor-pointer" onClick={() => handleDelete('Condition Specific', category, idx)}></i>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </Table>
                                    </div>
                                </div>
                            ))}
                        </Col>

                        <Col lg={4}>
                            <div className="premium-card h-100" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div className="p-4 border-bottom border-white border-opacity-10 d-flex align-items-center justify-content-between">
                                    <h6 className="fw-bold mb-0 text-white d-flex align-items-center gap-2">
                                        <i className="bi bi-clock-history text-warning"></i>
                                        AGE-BASED SCREENING
                                    </h6>
                                </div>
                                <div className="p-4">
                                    {guidelines[activePillar].ageBased.map((item, idx) => (
                                        <div key={idx} className="mb-4 position-relative ps-4 border-start border-secondary border-opacity-25 group">
                                            <div className="position-absolute top-0 start-0 translate-middle rounded-circle bg-black border border-secondary border-opacity-50" style={{ width: 8, height: 8, marginTop: '7px' }}></div>
                                            <div className="d-flex justify-content-between align-items-center mb-2">
                                                <span className="fw-bold text-white small">{item.range} Years • <span className="text-secondary">{item.gender}</span></span>
                                                <div className="d-flex align-items-center gap-2">
                                                    <span className="x-small fw-bold text-uppercase me-2" style={{ color: '#64748b', fontSize: '0.65rem' }}>{item.frequency}</span>
                                                    <i className="bi bi-pencil-square text-secondary opacity-50 hover-opacity-100 cursor-pointer small" onClick={() => handleEdit('Age-Based', null, idx, item)}></i>
                                                    <i className="bi bi-trash text-danger opacity-50 hover-opacity-100 cursor-pointer small" onClick={() => handleDelete('Age-Based', null, idx)}></i>
                                                </div>
                                            </div>
                                            <p className="text-secondary small mb-0 lh-sm p-2 rounded" style={{ background: 'rgba(255,255,255,0.02)' }}>{item.tests}</p>
                                        </div>
                                    ))}
                                    <div className="mt-4 p-3 rounded-3" style={{ background: 'rgba(6, 182, 212, 0.1)', border: '1px solid rgba(6, 182, 212, 0.2)' }}>
                                        <div className="d-flex gap-3">
                                            <i className="bi bi-info-circle-fill" style={{ color: '#06b6d4' }}></i>
                                            <small className="text-white text-opacity-75" style={{ lineHeight: '1.4' }}>
                                                These screenings are automatically suggested based on patient age/gender parameters.
                                            </small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </div>
            </div>

            {/* PRO Protocol Modal - Glass Effect */}
            <Modal
                show={showProtocolModal}
                onHide={() => setShowProtocolModal(false)}
                centered
                contentClassName="glass-modal-content"
                style={{
                    '--accent-color': pillars.find(p => p.id === activePillar)?.color || '#3b82f6',
                    '--accent-color-glow': `${pillars.find(p => p.id === activePillar)?.color}40` || '#3b82f640'
                }}
            >
                <Modal.Header closeButton closeVariant="white" className="glass-header border-0">
                    <Modal.Title className="fw-bold text-white fs-4">{editingItem ? 'Edit Protocol' : `Add to ${pillars.find(p => p.id === activePillar)?.label} Health`}</Modal.Title>
                </Modal.Header>
                <Modal.Body className="p-4 pt-2">
                    <Form>
                        <Form.Group className="mb-4">
                            <Form.Label className="glass-label">Protocol Type</Form.Label>
                            <Form.Select className="glass-input" value={protocolForm.type} onChange={(e) => setProtocolForm({ ...protocolForm, type: e.target.value })}>
                                <option className="bg-dark">Condition Specific</option>
                                <option className="bg-dark">Age/General Based</option>
                            </Form.Select>
                        </Form.Group>

                        {protocolForm.type === 'Condition Specific' && (
                            <>
                                <Form.Group className="mb-4">
                                    <Form.Label className="glass-label">Category</Form.Label>
                                    <Form.Select className="glass-input" value={protocolForm.category} onChange={(e) => setProtocolForm({ ...protocolForm, category: e.target.value })}>
                                        <option value="" className="bg-dark">Select Category...</option>
                                        {Object.keys(guidelines[activePillar].conditions).map(cat => <option key={cat} value={cat} className="bg-dark">{cat}</option>)}
                                        <option value="NEW" className="bg-dark">+ Add New Category</option>
                                    </Form.Select>
                                </Form.Group>
                                <Form.Group className="mb-4">
                                    <Form.Label className="glass-label">Condition Name</Form.Label>
                                    <Form.Control type="text" className="glass-input" value={protocolForm.condition} onChange={(e) => setProtocolForm({ ...protocolForm, condition: e.target.value })} />
                                </Form.Group>
                            </>
                        )}

                        {protocolForm.type === 'Age/General Based' && (
                            <>
                                <Form.Group className="mb-4">
                                    <Form.Label className="glass-label">Age Range</Form.Label>
                                    <Form.Control type="text" className="glass-input" placeholder="e.g. 20-30" value={protocolForm.range} onChange={(e) => setProtocolForm({ ...protocolForm, range: e.target.value })} />
                                </Form.Group>
                                <Form.Group className="mb-4">
                                    <Form.Label className="glass-label">Gender</Form.Label>
                                    <Form.Select className="glass-input" value={protocolForm.gender} onChange={(e) => setProtocolForm({ ...protocolForm, gender: e.target.value })}>
                                        <option className="bg-dark">Both</option>
                                        <option className="bg-dark">Male</option>
                                        <option className="bg-dark">Female</option>
                                    </Form.Select>
                                </Form.Group>
                            </>
                        )}

                        <Form.Group className="mb-4">
                            <Form.Label className="glass-label">Required Tests / Action</Form.Label>
                            <Form.Control type="text" className="glass-input" value={protocolForm.tests} onChange={(e) => setProtocolForm({ ...protocolForm, tests: e.target.value })} />
                        </Form.Group>
                        <Form.Group className="mb-5">
                            <Form.Label className="glass-label">Frequency</Form.Label>
                            <Form.Select className="glass-input" value={protocolForm.frequency} onChange={(e) => setProtocolForm({ ...protocolForm, frequency: e.target.value })}>
                                <option className="bg-dark">Select Frequency...</option>
                                <option className="bg-dark">Weekly</option>
                                <option className="bg-dark">Monthly</option>
                                <option className="bg-dark">Quarterly</option>
                                <option className="bg-dark">Yearly</option>
                                <option className="bg-dark">Once</option>
                            </Form.Select>
                        </Form.Group>
                        <Button className="w-100 glass-btn-primary py-3" onClick={handleSaveProtocol}>
                            {editingItem ? 'Update Protocol' : 'Save Protocol'}
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </AdminLayout>
    );
};

export default ManageRoutineCheckups;
