import { useState, useEffect, useMemo } from 'react';
import { Container, Row, Col, Card, Form, Button, InputGroup } from 'react-bootstrap';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';

const HealthParameters = () => {
    const { user } = useAuth();
    const { healthRecords, addHealthRecord, deleteHealthRecord } = useData();

    const [stats, setStats] = useState({
        weight: '',
        height: '',
        bp: '',
        heartRate: '',
        bloodSugar: ''
    });

    // Load latest data for user
    useEffect(() => {
        if (!user) return;

        // Helper to find latest record of a type
        const getLatestVal = (type) => {
            const records = healthRecords
                .filter(r => (r.patientId === user.id || r.patientName === user.name) && r.type === type)
                .sort((a, b) => new Date(b.date + 'T' + b.time) - new Date(a.date + 'T' + a.time));
            return records.length > 0 ? records[0].value : '';
        };

        setStats({
            weight: getLatestVal('Weight'),
            height: getLatestVal('Height'),
            bp: getLatestVal('Blood Pressure'),
            heartRate: getLatestVal('Heart Rate (Pulse)'),
            bloodSugar: getLatestVal('Blood Glucose')
        });
    }, [user, healthRecords]);

    const handleChange = (e, field) => {
        setStats(prev => ({ ...prev, [field]: e.target.value }));
    };

    // Calculate BMI
    const bmiData = useMemo(() => {
        const w = parseFloat(stats.weight);
        const h = parseFloat(stats.height) / 100; // convert cm to m

        if (!w || !h || h === 0) return { value: '--', category: 'Unknown', color: 'secondary' };

        const val = (w / (h * h)).toFixed(1);
        let category = '';
        let color = '';

        if (val < 18.5) { category = 'Underweight'; color = 'info'; }
        else if (val < 25) { category = 'Normal Weight'; color = 'success'; }
        else if (val < 30) { category = 'Overweight'; color = 'warning'; }
        else { category = 'Obese'; color = 'danger'; }

        return { value: val, category, color };
    }, [stats.weight, stats.height]);

    const handleUpdate = () => {
        if (!user) return;

        const date = new Date().toISOString().split('T')[0];
        const time = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

        const createRecord = (type, value, unit) => ({
            id: Date.now() + Math.random(),
            patientId: user.id || 0,
            patientName: user.name || 'User',
            type,
            value,
            unit,
            date,
            time
        });

        let updates = 0;
        if (stats.weight) { addHealthRecord(createRecord('Weight', stats.weight, 'kg')); updates++; }
        if (stats.height) { addHealthRecord(createRecord('Height', stats.height, 'cm')); updates++; }
        if (stats.bp) { addHealthRecord(createRecord('Blood Pressure', stats.bp, 'mmHg')); updates++; }
        if (stats.heartRate) { addHealthRecord(createRecord('Heart Rate (Pulse)', stats.heartRate, 'bpm')); updates++; }
        if (stats.bloodSugar) { addHealthRecord(createRecord('Blood Glucose', stats.bloodSugar, 'mg/dL')); updates++; }
        // Also add BMI record separately if you want to track it history
        if (bmiData.value !== '--') { addHealthRecord(createRecord('BMI', bmiData.value, 'kg/m²')); }

        if (updates > 0) {
            alert('Health records updated successfully!');
        } else {
            alert('Please enter some values to update.');
        }
    };

    // Filter and sort user records for history
    const userRecords = useMemo(() => {
        if (!user) return [];
        return healthRecords
            .filter(r => r.patientId === user.id || r.patientName === user.name)
            .sort((a, b) => new Date(b.date + 'T' + b.time) - new Date(a.date + 'T' + a.time));
    }, [healthRecords, user]);

    // Group records by Date + Time
    const groupedRecords = useMemo(() => {
        if (!userRecords.length) return [];

        const groups = {};
        userRecords.forEach(record => {
            const key = `${record.date}-${record.time}`;
            if (!groups[key]) {
                groups[key] = {
                    date: record.date,
                    time: record.time,
                    records: []
                };
            }
            groups[key].records.push(record);
        });

        // Convert to array and sort desc
        return Object.values(groups).sort((a, b) =>
            new Date(b.date + 'T' + b.time) - new Date(a.date + 'T' + a.time)
        );
    }, [userRecords]);

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh' }}>
            <Container>
                <div className="text-center mb-5">
                    <h2 className="display-4 fw-bold text-gradient">Health Parameters</h2>
                    <p className="lead text-light opacity-75">Track your vitals and body metrics</p>
                </div>

                <Row className="g-4 mb-5">
                    <Col md={4}>
                        <Card className="glass-card text-center p-4 h-100">
                            <div className="text-info fs-1 mb-3"><i className="bi bi-speedometer2"></i></div>
                            <h4 className="text-light fw-bold">BMI Calculator</h4>
                            <p className="text-secondary small">Body Mass Index</p>
                            <h1 className={`fw-bold text-${bmiData.color} display-4 mb-0`}>{bmiData.value}</h1>
                            <span className={`badge bg-${bmiData.color} bg-opacity-25 text-${bmiData.color} mb-3`}>{bmiData.category}</span>

                            <div className="mt-4 pt-3 border-top border-secondary border-opacity-25">
                                <div className="d-flex justify-content-between text-secondary small mb-1">
                                    <span>Height</span>
                                    <span className="text-light">{stats.height || '--'} cm</span>
                                </div>
                                <div className="d-flex justify-content-between text-secondary small">
                                    <span>Weight</span>
                                    <span className="text-light">{stats.weight || '--'} kg</span>
                                </div>
                            </div>
                        </Card>
                    </Col>
                    <Col md={8}>
                        <Card className="glass-card p-5 h-100">
                            <h4 className="text-light fw-bold mb-4">Update Vitals</h4>
                            <Row className="g-3">
                                <Col md={6}>
                                    <Form.Label className="text-secondary small">Weight (kg)</Form.Label>
                                    <InputGroup>
                                        <Form.Control
                                            type="number"
                                            value={stats.weight}
                                            onChange={(e) => handleChange(e, 'weight')}
                                            className="bg-transparent text-light border-secondary"
                                            placeholder="Ex: 70"
                                        />
                                        <InputGroup.Text className="bg-dark text-secondary border-secondary">kg</InputGroup.Text>
                                    </InputGroup>
                                </Col>
                                <Col md={6}>
                                    <Form.Label className="text-secondary small">Height (cm)</Form.Label>
                                    <InputGroup>
                                        <Form.Control
                                            type="number"
                                            value={stats.height}
                                            onChange={(e) => handleChange(e, 'height')}
                                            className="bg-transparent text-light border-secondary"
                                            placeholder="Ex: 175"
                                        />
                                        <InputGroup.Text className="bg-dark text-secondary border-secondary">cm</InputGroup.Text>
                                    </InputGroup>
                                </Col>
                                <Col md={6}>
                                    <Form.Label className="text-secondary small">Blood Pressure</Form.Label>
                                    <InputGroup>
                                        <InputGroup.Text className="bg-dark text-secondary border-secondary"><i className="bi bi-heart-pulse"></i></InputGroup.Text>
                                        <Form.Control
                                            type="text"
                                            value={stats.bp}
                                            onChange={(e) => handleChange(e, 'bp')}
                                            className="bg-transparent text-light border-secondary"
                                            placeholder="Ex: 120/80"
                                        />
                                    </InputGroup>
                                </Col>
                                <Col md={6}>
                                    <Form.Label className="text-secondary small">Heart Rate (bpm)</Form.Label>
                                    <InputGroup>
                                        <InputGroup.Text className="bg-dark text-secondary border-secondary"><i className="bi bi-activity"></i></InputGroup.Text>
                                        <Form.Control
                                            type="number"
                                            value={stats.heartRate}
                                            onChange={(e) => handleChange(e, 'heartRate')}
                                            className="bg-transparent text-light border-secondary"
                                            placeholder="Ex: 72"
                                        />
                                    </InputGroup>
                                </Col>
                                <Col md={6}>
                                    <Form.Label className="text-secondary small">Blood Sugar (mg/dL)</Form.Label>
                                    <InputGroup>
                                        <InputGroup.Text className="bg-dark text-secondary border-secondary"><i className="bi bi-droplet"></i></InputGroup.Text>
                                        <Form.Control
                                            type="number"
                                            value={stats.bloodSugar}
                                            onChange={(e) => handleChange(e, 'bloodSugar')}
                                            className="bg-transparent text-light border-secondary"
                                            placeholder="Ex: 90"
                                        />
                                    </InputGroup>
                                </Col>
                                <Col md={12} className="mt-4">
                                    <Button
                                        onClick={handleUpdate}
                                        className="btn-primary-custom w-100 py-3 rounded-pill fw-bold"
                                    >
                                        Update Records
                                    </Button>
                                </Col>
                            </Row>
                        </Card>
                    </Col>
                </Row>

                {/* History Section */}
                <Row>
                    <Col>
                        <Card className="glass-card p-4">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h4 className="text-light fw-bold m-0"><i className="bi bi-clock-history me-2"></i>History</h4>
                            </div>

                            <div className="table-responsive">
                                <table className="table table-dark table-hover bg-transparent">
                                    <thead>
                                        <tr>
                                            <th className="bg-transparent text-secondary border-secondary border-opacity-25">Date</th>
                                            <th className="bg-transparent text-secondary border-secondary border-opacity-25">Time</th>
                                            <th className="bg-transparent text-secondary border-secondary border-opacity-25">Checkup Details</th>
                                            <th className="bg-transparent text-secondary border-secondary border-opacity-25 text-end">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {groupedRecords.length > 0 ? (
                                            groupedRecords.map((group, idx) => (
                                                <tr key={idx}>
                                                    <td className="bg-transparent text-light border-secondary border-opacity-10 align-middle">{group.date}</td>
                                                    <td className="bg-transparent text-light border-secondary border-opacity-10 align-middle">{group.time}</td>
                                                    <td className="bg-transparent text-light border-secondary border-opacity-10 align-middle">
                                                        <div className="d-flex flex-wrap gap-2">
                                                            {group.records.map(record => (
                                                                <div key={record.id} className="badge bg-secondary bg-opacity-25 text-light fw-normal border border-secondary border-opacity-25 p-2 d-flex align-items-center gap-2">
                                                                    <span className="opacity-75">{record.type}</span>
                                                                    <span className="fw-bold text-white">{record.value} <span className="small opacity-75">{record.unit}</span></span>
                                                                    <i className="bi bi-x-circle-fill text-danger cursor-pointer hover-scale ms-1" onClick={(e) => { e.stopPropagation(); deleteHealthRecord(record.id); }} title="Remove this item"></i>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </td>
                                                    <td className="bg-transparent border-secondary border-opacity-10 text-end align-middle">
                                                        <Button
                                                            variant="link"
                                                            className="text-danger p-0 opacity-75 hover-opacity-100"
                                                            onClick={() => {
                                                                if (window.confirm('Delete all records for this checkup?')) {
                                                                    group.records.forEach(r => deleteHealthRecord(r.id));
                                                                }
                                                            }}
                                                            title="Delete Checkup"
                                                        >
                                                            <i className="bi bi-trash fs-5"></i>
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="4" className="bg-transparent text-center text-secondary py-4 border-secondary border-opacity-10">
                                                    No history found. Update your vitals to see records here.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default HealthParameters;
