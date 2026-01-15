import { useState, useMemo } from 'react';
import { Form, Button, Row, Col, Badge, InputGroup, Modal } from 'react-bootstrap';
import AdminLayout from './AdminLayout';
import { useData } from '../../context/DataContext';

const ManageHealthParameters = () => {
    const { users, healthRecords, addHealthRecord, updateHealthRecord, deleteHealthRecord } = useData();
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedPatientId, setSelectedPatientId] = useState(null);
    const [selectedParameterDetail, setSelectedParameterDetail] = useState(null); // 'Heart Rate', 'Blood Pressure', etc.

    // Fallback if users context is empty or loading
    const displayPatients = useMemo(() => {
        if (users && users.length > 0) return users;
        return [
            { id: 1, name: "Amit Kumar", age: 34, gender: "Male" },
            { id: 2, name: "Sneha Patel", age: 28, gender: "Female" },
            { id: 3, name: "John Doe", age: 45, gender: "Male" },
            { id: 4, name: "Priya S.", age: 52, gender: "Female" },
            { id: 5, name: "Vikram R.", age: 39, gender: "Male" }
        ];
    }, [users]);

    const parameterTypes = [
        { name: "Heart Rate (Pulse)", unit: "BPM", icon: "bi-heart-pulse-fill", color: "success" },
        { name: "Blood Pressure", unit: "mmHg", icon: "bi-speedometer2", color: "primary" },
        { name: "Blood Oxygen Level (SpO2)", unit: "%", icon: "bi-lungs-fill", color: "info" },
        { name: "Body Temperature", unit: "°F", icon: "bi-thermometer-half", color: "warning" },
        { name: "Respiratory Rate", unit: "breaths/min", icon: "bi-lungs", color: "success" },
        { name: "Blood Glucose (Fasting)", unit: "mg/dL", icon: "bi-droplet-fill", color: "danger" },
        { name: "Blood Glucose (Post-meal)", unit: "mg/dL", icon: "bi-droplet-half", color: "danger" },
        { name: "HbA1c", unit: "%", icon: "bi-activity", color: "danger" },
        { name: "Body Mass Index (BMI)", unit: "kg/m²", icon: "bi-person-standing", color: "info" },
        { name: "Weight", unit: "kg", icon: "bi-person", color: "primary" },
    ];

    const [newRecord, setNewRecord] = useState({
        id: null,
        patientId: '',
        type: 'Heart Rate (Pulse)',
        value: '',
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    });

    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [preselectedParamType, setPreselectedParamType] = useState(null);

    // Filter Patients
    const filteredPatients = useMemo(() => {
        return displayPatients.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [searchTerm, displayPatients]);

    // Selected Patient Data
    const selectedPatient = useMemo(() => {
        return displayPatients.find(p => p.id === selectedPatientId) || displayPatients[0];
    }, [selectedPatientId, displayPatients]);

    // Records for Selected Patient
    const patientRecords = useMemo(() => {
        if (!selectedPatient) return [];
        return healthRecords.filter(r => r.patientId === selectedPatient.id).sort((a, b) => new Date(a.date + 'T' + a.time) - new Date(b.date + 'T' + b.time));
    }, [selectedPatient, healthRecords]);

    // Group records by type for cards
    const groupedRecords = useMemo(() => {
        const grouped = {};
        patientRecords.forEach(record => {
            if (!grouped[record.type]) {
                grouped[record.type] = [];
            }
            grouped[record.type].push(record);
        });
        // Sort ascending for chart
        Object.keys(grouped).forEach(key => {
            grouped[key].sort((a, b) => new Date(a.date + 'T' + a.time) - new Date(b.date + 'T' + b.time));
        });
        return grouped;
    }, [patientRecords]);

    const handleSaveRecord = (e) => {
        e.preventDefault();
        if (!newRecord.patientId || !newRecord.value) return;

        const patient = displayPatients.find(p => p.id === parseInt(newRecord.patientId));
        const paramType = parameterTypes.find(p => p.name === newRecord.type);
        const recordData = {
            ...newRecord,
            patientId: parseInt(newRecord.patientId),
            patientName: patient?.name || "Unknown",
            unit: paramType?.unit || ""
        };

        if (isEditing) {
            updateHealthRecord(recordData);
        } else {
            // Check if exist update or add new
            const existing = healthRecords.find(r => r.patientId === recordData.patientId && r.type === recordData.type && r.date === recordData.date);
            if (existing) {
                updateHealthRecord({ ...existing, value: recordData.value, time: recordData.time });
            } else {
                addHealthRecord({ ...recordData, id: Date.now() });
            }
        }
        setShowModal(false);
    };

    const handleDelete = (id) => {
        if (window.confirm("Delete this health record?")) {
            deleteHealthRecord(id);
        }
    }

    const handleEdit = (record) => {
        setNewRecord(record);
        setIsEditing(true);
        setPreselectedParamType(null);
        setShowModal(true);
    };

    const handleShowAdd = (paramType = null) => {
        setPreselectedParamType(paramType);
        setNewRecord({
            id: null,
            patientId: selectedPatient?.id || '',
            type: paramType || 'Heart Rate (Pulse)',
            value: '',
            date: new Date().toISOString().split('T')[0],
            time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
        });
        setIsEditing(false);
        setShowModal(true);
    }

    const handleViewDetail = (type) => {
        setSelectedParameterDetail(type);
    };

    const handleBackToDashboard = () => {
        setSelectedParameterDetail(null);
    };

    // --- HEALTH STATUS LOGIC ---
    const getHealthStatus = (type, value) => {
        const numVal = parseFloat(value);
        if (isNaN(numVal)) return { color: 'secondary', text: 'N/A' };

        if (type.includes("BMI")) {
            const age = selectedPatient?.age ? parseInt(selectedPatient.age) : 30;
            if (age < 18) {
                if (numVal < 14) return { color: 'warning', text: 'Underweight' };
                if (numVal > 25) return { color: 'danger', text: 'Overweight' };
                return { color: 'info', text: 'Child Growth' };
            }
            if (numVal < 18.5) return { color: 'warning', text: 'Underweight' };
            if (numVal < 25) return { color: 'success', text: 'Healthy' };
            if (numVal < 30) return { color: 'warning', text: 'Overweight' };
            return { color: 'danger', text: 'Obese' };
        }
        if (type.includes("Heart")) {
            if (numVal < 60) return { color: 'warning', text: 'Bradycardia' };
            if (numVal > 100) return { color: 'danger', text: 'Tachycardia' };
            return { color: 'success', text: 'Normal' };
        }
        if (type.includes("Oxygen")) {
            if (numVal < 90) return { color: 'danger', text: 'Critical' };
            if (numVal < 95) return { color: 'warning', text: 'Low' };
            return { color: 'success', text: 'Normal' };
        }
        if (type.includes("Glucose")) {
            if (numVal > 140) return { color: 'danger', text: 'High' };
            if (numVal > 100) return { color: 'warning', text: 'Elevated' };
            return { color: 'success', text: 'Normal' };
        }
        if (type.includes("Temperature")) {
            if (numVal > 99.5) return { color: 'warning', text: 'Fever' };
            if (numVal > 103) return { color: 'danger', text: 'High Fever' };
            return { color: 'success', text: 'Normal' };
        }
        return { color: 'secondary', text: 'Recorded' };
    };

    const getBarHeight = (val) => {
        const num = parseFloat(val);
        if (isNaN(num)) return 10;
        return Math.min(Math.max((num / 150) * 100, 10), 100);
    };

    const formatDateShort = (dateStr) => {
        const d = new Date(dateStr);
        return `${d.getDate()}/${d.getMonth() + 1}`;
    }

    return (
        <AdminLayout>
            <style>{`
                :root {
                    --sidebar-bg: #0b1120;
                    --content-bg: #0f172a;
                    --card-bg: #1e293b;
                    --active-blue: #2563eb;
                }
                .dashboard-dark {
                    background-color: var(--content-bg);
                    color: white;
                    font-family: 'Inter', sans-serif;
                }
                .sidebar-dark {
                    background-color: var(--sidebar-bg);
                    border-right: 1px solid rgba(255,255,255,0.05);
                }
                .metric-card {
                    background-color: var(--card-bg);
                    border-radius: 12px;
                    border: 1px solid rgba(255,255,255,0.05);
                    transition: transform 0.2s, box-shadow 0.2s;
                }
                .metric-card:hover {
                    transform: translateY(-2px);
                    border-color: rgba(255,255,255,0.1);
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
                    cursor: pointer;
                }
                .big-chart-card {
                    background-color: var(--card-bg);
                    border-radius: 12px;
                    border: 1px solid rgba(255,255,255,0.05);
                }
                .patient-item-active {
                    background-color: var(--active-blue) !important;
                    color: white !important;
                    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
                }
                .search-input {
                    background-color: rgba(255,255,255,0.05);
                    border: none;
                    color: white;
                }
                .search-input:focus {
                    background-color: rgba(255,255,255,0.1);
                    color: white;
                    box-shadow: none;
                }
                .graph-bar {
                     background-color: #10b981;
                     border-radius: 4px;
                     width: 6px;
                     transition: height 0.3s ease;
                }
                .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
            `}</style>

            <Row className="h-100 g-0 dashboard-dark">
                {/* --- LEFT SIDEBAR --- */}
                <Col md={3} className="sidebar-dark d-flex flex-column h-100 px-3 py-4">
                    <h5 className="fw-bold mb-4 px-2 tracking-wide font-outfit">Patients</h5>
                    <InputGroup className="mb-4">
                        <InputGroup.Text className="bg-transparent border-0 ps-3" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                            <i className="bi bi-search text-muted"></i>
                        </InputGroup.Text>
                        <Form.Control type="text" placeholder="Search" className="search-input py-2" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                    </InputGroup>
                    <div className="flex-grow-1 overflow-auto custom-scrollbar">
                        {filteredPatients.length > 0 ? filteredPatients.map(patient => (
                            <div key={patient.id} onClick={() => { setSelectedPatientId(patient.id); setSelectedParameterDetail(null); }} className={`d-flex align-items-center gap-3 p-3 mb-2 rounded-3 cursor-pointer transition-all ${selectedPatient?.id === patient.id ? 'patient-item-active' : 'hover-bg-white-5'}`}>
                                <div className={`rounded-circle d-flex align-items-center justify-content-center fw-bold ${selectedPatient?.id === patient.id ? 'bg-white text-primary' : 'bg-secondary bg-opacity-25 text-light'}`} style={{ width: 40, height: 40 }}>{patient.name.charAt(0)}</div>
                                <div className="flex-grow-1">
                                    <h6 className="mb-0 fw-bold font-outfit">{patient.name}</h6>
                                    <small className="opacity-75" style={{ fontSize: '0.75rem' }}>{patient.age || '30'} yrs • {patient.gender || 'Other'}</small>
                                </div>
                                {selectedPatient?.id === patient.id && <i className="bi bi-chevron-right small"></i>}
                            </div>
                        )) : <div className="text-center text-muted py-5">No patients found</div>}
                    </div>
                </Col>

                {/* --- MAIN CONTENT --- */}
                <Col md={9} className="h-100 overflow-auto p-4 p-md-5 custom-scrollbar">
                    {selectedPatient ? (
                        <>
                            {selectedParameterDetail ? (
                                // --- DETAIL VIEW FOR A PARAMETER ---
                                <div className="animate-fade-in h-100 d-flex flex-column">
                                    <div className="d-flex align-items-center justify-content-between mb-4">
                                        <div className="d-flex align-items-center gap-3">
                                            <Button variant="outline-secondary" className="rounded-circle d-flex justify-content-center align-items-center border-opacity-25 text-white" style={{ width: 40, height: 40 }} onClick={handleBackToDashboard}>
                                                <i className="bi bi-arrow-left"></i>
                                            </Button>
                                            <h3 className="fw-bold mb-0 font-outfit">{selectedParameterDetail} History</h3>
                                        </div>
                                        <Button variant="primary" className="rounded-pill px-4" onClick={() => handleShowAdd(selectedParameterDetail)}>
                                            <i className="bi bi-plus-lg me-2"></i>Add Reading
                                        </Button>
                                    </div>

                                    <Row className="g-4 mb-4">
                                        {/* Large Chart Area */}
                                        <Col xs={12}>
                                            <div className="big-chart-card p-4">
                                                <h6 className="text-uppercase text-secondary fw-bold small letter-spacing-1 mb-4">Trend Analysis</h6>
                                                <div style={{ height: '300px' }} className="d-flex align-items-end justify-content-between border-bottom border-secondary border-opacity-25 pb-2">
                                                    {patientRecords.filter(r => r.type === selectedParameterDetail).length > 0 ? (
                                                        patientRecords.filter(r => r.type === selectedParameterDetail).slice(-20).map((rec, idx) => {
                                                            const h = getBarHeight(rec.value);
                                                            const s = getHealthStatus(selectedParameterDetail, rec.value);
                                                            const barColor = s.text === 'Normal' ? '#10b981' : `var(--bs-${s.color})`;
                                                            return (
                                                                <div key={idx} className="d-flex flex-column align-items-center justify-content-end h-100 flex-grow-1 px-1">
                                                                    <div title={`${rec.value} on ${rec.date}`} className="w-100 rounded-top opacity-75 hover-opacity-100 transition-all" style={{ height: `${h}%`, backgroundColor: barColor, minWidth: '10px', maxWidth: '40px' }}></div>
                                                                    <div className="text-secondary mt-2 small text-truncate text-center w-100" style={{ fontSize: '10px' }}>{formatDateShort(rec.date)}</div>
                                                                </div>
                                                            )
                                                        })
                                                    ) : <div className="w-100 h-100 d-flex align-items-center justify-content-center text-muted">No data available</div>}
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>

                                    {/* History Table */}
                                    <div className="big-chart-card p-0 flex-grow-1 d-flex flex-column overflow-hidden">
                                        <div className="p-4 border-bottom border-secondary border-opacity-25">
                                            <h6 className="text-uppercase text-secondary fw-bold small letter-spacing-1 mb-0">Detailed Log</h6>
                                        </div>
                                        <div className="overflow-auto custom-scrollbar flex-grow-1">
                                            <table className="table table-dark table-hover mb-0 bg-transparent">
                                                <thead className="sticky-top bg-dark">
                                                    <tr>
                                                        <th className="p-3 text-secondary small text-uppercase">Date</th>
                                                        <th className="p-3 text-secondary small text-uppercase">Value</th>
                                                        <th className="p-3 text-secondary small text-uppercase">Status</th>
                                                        <th className="p-3 text-secondary small text-uppercase text-end">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {patientRecords.filter(r => r.type === selectedParameterDetail).map(rec => {
                                                        const s = getHealthStatus(rec.type, rec.value);
                                                        return (
                                                            <tr key={rec.id}>
                                                                <td className="p-3 align-middle">{rec.date} <span className="text-secondary ms-2 small">{rec.time}</span></td>
                                                                <td className="p-3 align-middle fw-bold fs-5">{rec.value} <span className="text-secondary fs-6 fw-normal ms-1">{rec.unit}</span></td>
                                                                <td className="p-3 align-middle"><Badge bg={s.color} className="fw-normal">{s.text}</Badge></td>
                                                                <td className="p-3 align-middle text-end">
                                                                    <Button variant="link" className="text-secondary p-0 me-3" onClick={() => handleEdit(rec)}><i className="bi bi-pencil"></i></Button>
                                                                    <Button variant="link" className="text-danger p-0" onClick={() => handleDelete(rec.id)}><i className="bi bi-trash"></i></Button>
                                                                </td>
                                                            </tr>
                                                        )
                                                    })}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                // --- DASHBOARD OVERVIEW ---
                                <div className="animate-fade-in">
                                    <div className="d-flex justify-content-between align-items-start mb-5">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold shadow-lg" style={{ width: 56, height: 56, fontSize: '1.5rem' }}>{selectedPatient.name.charAt(0)}</div>
                                            <div>
                                                <h3 className="fw-bold mb-0 font-outfit">{selectedPatient.name}</h3>
                                                <div className="d-flex gap-3 text-secondary small">
                                                    <span><i className="bi bi-person me-1"></i>ID: #{String(selectedPatient.id).padStart(4, '0')}</span>
                                                    <span><i className="bi bi-activity me-1"></i>Records: {patientRecords.length}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <Button variant="outline-primary" size="sm" className="rounded-pill px-3 border-secondary border-opacity-25 text-light hover-primary"><i className="bi bi-funnel me-2"></i>Filters</Button>
                                    </div>
                                    <h6 className="text-uppercase text-secondary fw-bold small letter-spacing-1 mb-4 font-outfit opacity-75">Health Metrics</h6>
                                    <Row className="g-4">
                                        {parameterTypes.map((param, index) => {
                                            const type = param.name;
                                            const records = groupedRecords[type] || [];
                                            const latest = records.length > 0 ? records[records.length - 1] : null;
                                            const status = latest ? getHealthStatus(type, latest.value) : null;
                                            return (
                                                <Col lg={6} xl={6} key={index}>
                                                    <div className="metric-card p-4 h-100 d-flex flex-column position-relative overflow-hidden group" onClick={() => handleViewDetail(type)}>
                                                        <div className="d-flex justify-content-between align-items-start mb-4">
                                                            <div className="d-flex gap-3">
                                                                <div className={`rounded-circle d-flex align-items-center justify-content-center bg-dark text-${param.color}`} style={{ width: 48, height: 48, backgroundColor: 'rgba(0,0,0,0.3)' }}><i className={`bi ${param.icon} fs-5`}></i></div>
                                                                <div>
                                                                    <h5 className="fw-bold mb-0 font-outfit">{type}</h5>
                                                                    <div className="text-secondary x-small mt-1">{latest ? `Latest: ${latest.date}` : 'No data recorded'}</div>
                                                                </div>
                                                            </div>
                                                            <div className="text-end">
                                                                {latest ? (
                                                                    <>
                                                                        <div className="display-6 fw-bold lh-1">{latest.value}</div>
                                                                        <div className="text-secondary x-small text-uppercase fw-bold mt-1 d-flex justify-content-end align-items-center gap-2">
                                                                            {status.text !== 'Normal' && status.text !== 'Recorded' && <Badge bg={status.color} className="fw-normal rounded-1 py-1 px-2">{status.text}</Badge>}
                                                                            <span>{param.unit}</span>
                                                                        </div>
                                                                    </>
                                                                ) : <div className="display-6 fw-bold text-muted opacity-25">--</div>}
                                                            </div>
                                                        </div>
                                                        <div className="flex-grow-1 d-flex align-items-end mb-4" style={{ height: '80px' }}>
                                                            {records.length > 0 ? (
                                                                <div className="d-flex align-items-end gap-3 w-100 h-100">
                                                                    {records.slice(-7).map((rec, idx) => {
                                                                        const h = getBarHeight(rec.value);
                                                                        const s = getHealthStatus(type, rec.value);
                                                                        const barColor = s.text === 'Normal' ? '#10b981' : `var(--bs-${s.color})`;
                                                                        return (
                                                                            <div key={idx} className="d-flex flex-column align-items-center justify-content-end h-100 flex-grow-1" style={{ maxWidth: '20px' }}>
                                                                                <div className="graph-bar w-100" style={{ height: `${h}%`, backgroundColor: barColor, opacity: 0.8 }} title={`${rec.value} ${param.unit}`}></div>
                                                                                <span className="text-secondary mt-1 opacity-50" style={{ fontSize: '9px' }}>{formatDateShort(rec.date)}</span>
                                                                            </div>
                                                                        )
                                                                    })}
                                                                </div>
                                                            ) : <div className="w-100 text-center text-secondary opacity-25 fst-italic small">Start tracking to see trends</div>}
                                                        </div>
                                                        <div className="d-flex justify-content-between align-items-center border-top border-secondary border-opacity-10 pt-3">
                                                            <Button variant="link" className="text-primary p-0 text-decoration-none fw-bold small d-flex align-items-center gap-1 hover-scale" onClick={(e) => { e.stopPropagation(); handleShowAdd(type); }}><i className="bi bi-plus-circle-fill"></i> Add Reading</Button>
                                                            <small className="text-secondary fw-bold x-small text-uppercase opacity-50 cursor-pointer letter-spacing-1 hover-text-white transition-colors">Click For Details <i className="bi bi-arrow-right ms-1"></i></small>
                                                        </div>
                                                    </div>
                                                </Col>
                                            );
                                        })}
                                    </Row>
                                </div>
                            )}
                        </>
                    ) : <div className="d-flex flex-column align-items-center justify-content-center h-100 text-secondary opacity-50"><i className="bi bi-people display-1 mb-3"></i><p>Select a patient to view health records</p></div>}
                </Col>
            </Row>

            {/* Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)} centered contentClassName="bg-dark text-light border-secondary">
                <Modal.Header closeButton closeVariant="white" className="border-secondary bg-black bg-opacity-25"><Modal.Title className="font-outfit">{isEditing ? 'Edit Reading' : 'New Reading'}</Modal.Title></Modal.Header>
                <Modal.Body className="bg-black bg-opacity-25">
                    <Form onSubmit={handleSaveRecord}>
                        <Form.Group className="mb-3"><Form.Label className="text-secondary small text-uppercase fw-bold letter-spacing-1">Parameter Type</Form.Label><Form.Select className="bg-dark text-white border-secondary" value={newRecord.type} onChange={(e) => setNewRecord({ ...newRecord, type: e.target.value })} disabled={!!preselectedParamType}>{parameterTypes.map((t, i) => <option key={i} value={t.name}>{t.name}</option>)}</Form.Select></Form.Group>
                        <Row><Col xs={6}><Form.Group className="mb-3"><Form.Label className="text-secondary small text-uppercase fw-bold letter-spacing-1">Value</Form.Label><InputGroup><Form.Control type="number" step="any" className="bg-dark text-white border-secondary" value={newRecord.value} onChange={(e) => setNewRecord({ ...newRecord, value: e.target.value })} required placeholder="0.0" /><InputGroup.Text className="bg-dark text-secondary border-secondary">{parameterTypes.find(p => p.name === newRecord.type)?.unit}</InputGroup.Text></InputGroup></Form.Group></Col><Col xs={6}><Form.Group className="mb-3"><Form.Label className="text-secondary small text-uppercase fw-bold letter-spacing-1">Date</Form.Label><Form.Control type="date" className="bg-dark text-white border-secondary" value={newRecord.date} onChange={(e) => setNewRecord({ ...newRecord, date: e.target.value })} required /></Form.Group></Col></Row>
                        <div className="d-flex justify-content-end gap-2 mt-3"><Button variant="link" className="text-secondary text-decoration-none" onClick={() => setShowModal(false)}>Cancel</Button><Button type="submit" variant="primary" className="px-4">Save Entry</Button></div>
                    </Form>
                </Modal.Body>
            </Modal>
        </AdminLayout>
    );
};

export default ManageHealthParameters;
