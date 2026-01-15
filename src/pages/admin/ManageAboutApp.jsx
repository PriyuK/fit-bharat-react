import { useState, useEffect } from 'react';
import { Row, Col, Card, Form, Button, Badge } from 'react-bootstrap';
import AdminLayout from './AdminLayout';
import { useData } from '../../context/DataContext';

const ManageAboutApp = () => {
    const { appInfo, updateAppInfo } = useData();
    // Local state to handle form inputs before saving
    const [appData, setAppData] = useState({
        appName: "",
        version: "",
        tagline: "",
        description: "",
        contactEmail: "",
        features: []
    });

    useEffect(() => {
        if (appInfo) {
            setAppData(appInfo);
        }
    }, [appInfo]);

    const [newFeature, setNewFeature] = useState("");

    const handleAddFeature = () => {
        if (newFeature.trim()) {
            setAppData({ ...appData, features: [...appData.features, newFeature] });
            setNewFeature("");
        }
    };

    const handleRemoveFeature = (index) => {
        const updatedFeatures = appData.features.filter((_, i) => i !== index);
        setAppData({ ...appData, features: updatedFeatures });
    };

    const handleSave = () => {
        updateAppInfo(appData);
        alert("App details updated successfully!");
    };

    return (
        <AdminLayout>
            <div className="d-flex flex-column h-100">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 className="text-light fw-bold fs-3" style={{ fontFamily: '"Outfit", sans-serif' }}>App Content</h2>
                        <p className="text-secondary small mb-0">Manage 'About App' section content.</p>
                    </div>
                    <Button variant="primary" className="btn-primary-custom rounded-pill px-4 shadow-lg text-white fst-italic" onClick={handleSave}>
                        <i className="bi bi-save me-2"></i> Save Changes
                    </Button>
                </div>

                <Row className="g-4">
                    <Col lg={8}>
                        <Card className="glass-card border-0 p-4 h-100">
                            <h5 className="text-light fw-bold mb-4 border-bottom border-secondary border-opacity-25 pb-2">General Information</h5>
                            <Form>
                                <Row className="mb-3">
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label className="text-secondary small text-uppercase">App Name</Form.Label>
                                            <Form.Control
                                                type="text"
                                                className="bg-dark text-light border-secondary p-3 rounded-3"
                                                value={appData.appName}
                                                onChange={(e) => setAppData({ ...appData, appName: e.target.value })}
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label className="text-secondary small text-uppercase">Version</Form.Label>
                                            <Form.Control
                                                type="text"
                                                className="bg-dark text-light border-secondary p-3 rounded-3"
                                                value={appData.version}
                                                onChange={(e) => setAppData({ ...appData, version: e.target.value })}
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Form.Group className="mb-3">
                                    <Form.Label className="text-secondary small text-uppercase">Tagline</Form.Label>
                                    <Form.Control
                                        type="text"
                                        className="bg-dark text-light border-secondary p-3 rounded-3"
                                        value={appData.tagline}
                                        onChange={(e) => setAppData({ ...appData, tagline: e.target.value })}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label className="text-secondary small text-uppercase">Description</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={5}
                                        className="bg-dark text-light border-secondary p-3 rounded-3"
                                        value={appData.description}
                                        onChange={(e) => setAppData({ ...appData, description: e.target.value })}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label className="text-secondary small text-uppercase">Contact Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        className="bg-dark text-light border-secondary p-3 rounded-3"
                                        value={appData.contactEmail}
                                        onChange={(e) => setAppData({ ...appData, contactEmail: e.target.value })}
                                    />
                                </Form.Group>
                            </Form>
                        </Card>
                    </Col>

                    <Col lg={4}>
                        <Card className="glass-card border-0 p-4 h-100">
                            <h5 className="text-light fw-bold mb-4 border-bottom border-secondary border-opacity-25 pb-2">Key Features</h5>
                            <div className="mb-3 d-flex gap-2">
                                <Form.Control
                                    type="text"
                                    placeholder="Add new feature..."
                                    className="bg-dark text-light border-secondary"
                                    value={newFeature}
                                    onChange={(e) => setNewFeature(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleAddFeature()}
                                />
                                <Button variant="success" onClick={handleAddFeature}>
                                    <i className="bi bi-plus-lg"></i>
                                </Button>
                            </div>

                            <div className="d-flex flex-column gap-2">
                                {appData.features.map((feature, index) => (
                                    <div key={index} className="d-flex justify-content-between align-items-center p-3 rounded-3 bg-dark bg-opacity-50 border border-secondary border-opacity-25 group-hover-action">
                                        <span className="text-light">{feature}</span>
                                        <Button variant="link" className="text-danger p-0 opacity-50 group-hover-visible hover-opacity-100" onClick={() => handleRemoveFeature(index)}>
                                            <i className="bi bi-x-circle-fill"></i>
                                        </Button>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-5 p-3 rounded-3 bg-warning bg-opacity-10 border border-warning border-opacity-25 text-warning small">
                                <i className="bi bi-info-circle-fill me-2"></i>
                                These features will be highlighted on the landing page 'About' section.
                            </div>
                        </Card>
                    </Col>
                </Row>
            </div>
        </AdminLayout>
    );
};

export default ManageAboutApp;
