import { useState, useEffect } from 'react';
import { Row, Col, Card, Form, Button, Badge, Image } from 'react-bootstrap';
import AdminLayout from './AdminLayout';
import { useData } from '../../context/DataContext';

const ManageAboutDoctor = () => {
    const { doctorProfile, updateDoctorProfile } = useData();
    // Local state
    const [doctorData, setDoctorData] = useState({
        name: "",
        title: "",
        image: "",
        experience: "",
        specialty: "",
        bio: "",
        education: [],
        socials: { linkedin: "", twitter: "" }
    });

    useEffect(() => {
        if (doctorProfile) {
            setDoctorData(doctorProfile);
        }
    }, [doctorProfile]);

    const handleSave = () => {
        updateDoctorProfile(doctorData);
        alert("Doctor profile updated successfully!");
    };

    return (
        <AdminLayout>
            <div className="d-flex flex-column h-100">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 className="text-light fw-bold fs-3" style={{ fontFamily: '"Outfit", sans-serif' }}>Doctor Profile</h2>
                        <p className="text-secondary small mb-0">Manage 'About Dr. Lalit Makhija' content.</p>
                    </div>
                    <Button variant="primary" className="btn-primary-custom rounded-pill px-4 shadow-lg text-white fst-italic" onClick={handleSave}>
                        <i className="bi bi-save me-2"></i> Save Profile
                    </Button>
                </div>

                <Row className="g-4">
                    {/* Left Column: Image & Basic Info */}
                    <Col xl={4} lg={5}>
                        <Card className="glass-card border-0 p-4 h-100 text-center">
                            <div className="position-relative d-inline-block mx-auto mb-4 group-hover-action">
                                <Image
                                    src={doctorData.image}
                                    roundedCircle
                                    style={{ width: '180px', height: '180px', objectFit: 'cover', border: '5px solid rgba(255,255,255,0.1)' }}
                                    className="shadow-glow-light"
                                />
                            </div>

                            <Form.Group className="mb-3 text-start">
                                <Form.Label className="text-secondary small text-uppercase fw-bold">Profile Image URL</Form.Label>
                                <Form.Control
                                    type="text"
                                    className="bg-dark text-light border-secondary p-2 rounded-3 small text-truncate"
                                    value={doctorData.image}
                                    onChange={(e) => setDoctorData({ ...doctorData, image: e.target.value })}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3 text-start">
                                <Form.Label className="text-secondary small text-uppercase fw-bold">Full Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    className="bg-dark text-light border-secondary p-3 rounded-pill text-center fw-bold"
                                    value={doctorData.name}
                                    onChange={(e) => setDoctorData({ ...doctorData, name: e.target.value })}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3 text-start">
                                <Form.Label className="text-secondary small text-uppercase fw-bold">Title / Designation</Form.Label>
                                <Form.Control
                                    type="text"
                                    className="bg-dark text-light border-secondary p-3 rounded-pill text-center"
                                    value={doctorData.title}
                                    onChange={(e) => setDoctorData({ ...doctorData, title: e.target.value })}
                                />
                            </Form.Group>

                            <div className="d-flex gap-2 justify-content-center mt-4 pt-4 border-top border-secondary border-opacity-25">
                                <div className="text-center px-3 border-end border-secondary border-opacity-25">
                                    <div className="fw-bold text-success fs-5">{doctorData.experience}</div>
                                    <small className="text-secondary x-small text-uppercase">Experience</small>
                                </div>
                                <div className="text-center px-3">
                                    <div className="fw-bold text-info fs-5">5000+</div>
                                    <small className="text-secondary x-small text-uppercase">Patients</small>
                                </div>
                            </div>
                        </Card>
                    </Col>

                    {/* Right Column: Detailed Info */}
                    <Col xl={8} lg={7}>
                        <Card className="glass-card border-0 p-4 h-100">
                            <h5 className="text-light fw-bold mb-4 border-bottom border-secondary border-opacity-25 pb-2">Professional Details</h5>

                            <Form>
                                <Form.Group className="mb-4">
                                    <Form.Label className="text-secondary small text-uppercase">Professional Bio</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={6}
                                        className="bg-dark text-light border-secondary p-3 rounded-3"
                                        value={doctorData.bio}
                                        onChange={(e) => setDoctorData({ ...doctorData, bio: e.target.value })}
                                    />
                                </Form.Group>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-4">
                                            <Form.Label className="text-secondary small text-uppercase">Specialty</Form.Label>
                                            <Form.Control
                                                type="text"
                                                className="bg-dark text-light border-secondary p-3 rounded-3"
                                                value={doctorData.specialty}
                                                onChange={(e) => setDoctorData({ ...doctorData, specialty: e.target.value })}
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-4">
                                            <Form.Label className="text-secondary small text-uppercase">LinkedIn URL</Form.Label>
                                            <Form.Control
                                                type="text"
                                                className="bg-dark text-light border-secondary p-3 rounded-3"
                                                value={doctorData.socials.linkedin}
                                                onChange={(e) => setDoctorData({ ...doctorData, socials: { ...doctorData.socials, linkedin: e.target.value } })}
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Form.Group className="mb-3">
                                    <Form.Label className="text-secondary small text-uppercase">Education & Qualifications</Form.Label>
                                    <div className="bg-dark bg-opacity-50 p-3 rounded-3 border border-secondary border-opacity-25">
                                        {doctorData.education.map((edu, idx) => (
                                            <div key={idx} className="d-flex align-items-center mb-2 last-no-mb">
                                                <i className="bi bi-mortarboard-fill text-warning me-3"></i>
                                                <Form.Control
                                                    type="text"
                                                    className="bg-transparent text-light border-0 p-0 m-0 shadow-none border-bottom border-secondary border-dotted"
                                                    value={edu}
                                                    onChange={(e) => {
                                                        const newEdu = [...doctorData.education];
                                                        newEdu[idx] = e.target.value;
                                                        setDoctorData({ ...doctorData, education: newEdu });
                                                    }}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                    <small className="text-secondary mt-2 d-block fst-italic">* Edit lines directly to update qualifications.</small>
                                </Form.Group>
                            </Form>
                        </Card>
                    </Col>
                </Row>
            </div>
        </AdminLayout>
    );
};

export default ManageAboutDoctor;
