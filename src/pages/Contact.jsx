import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { submitEnquiry } from '../services/api';
import { useNavigate } from 'react-router-dom';

const Contact = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));
    const token = localStorage.getItem('token');

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: ''
    });

    const [status, setStatus] = useState({ type: '', msg: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!token) {
            setStatus({ type: 'danger', msg: 'Please login to submit an enquiry.' });
            setTimeout(() => navigate('/login'), 2000);
            return;
        }

        setLoading(true);
        setStatus({ type: '', msg: '' });

        try {
            const payload = {
                name: `${formData.firstName} ${formData.lastName}`,
                email: formData.email,
                phone: formData.phone,
                message: formData.message
            };

            const result = await submitEnquiry(payload, token);

            if (result._id) {
                setStatus({ type: 'success', msg: 'Enquiry submitted successfully! We will contact you soon.' });
                setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' });
            } else {
                setStatus({ type: 'danger', msg: result.message || 'Something went wrong.' });
            }
        } catch (err) {
            setStatus({ type: 'danger', msg: 'Failed to connect to the server.' });
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="pt-5">
            <div className="bg-light py-5 mb-5">
                <Container className="text-center">
                    <h1 className="display-4 fw-bold mb-3 text-primary">Contact Us</h1>
                    <p className="lead text-secondary mx-auto" style={{ maxWidth: '600px' }}>
                        Have questions? We're here to help you start your journey.
                    </p>
                </Container>
            </div>



            <Container className="pb-5">
                <Row className="g-5">
                    {/* Contact Info */}
                    <Col lg={5}>
                        <div className="mb-5">
                            <h3 className="h2 fw-bold mb-4 text-primary">Get in Touch</h3>
                            <div className="d-flex flex-column gap-4">
                                <div className="d-flex gap-3">
                                    <div className="text-warning"><MapPin size={24} /></div>
                                    <div>
                                        <h4 className="h5 fw-bold mb-1">Visit Us</h4>
                                        <p className="text-secondary mb-0">123 Education Hub, Knowledge Park,<br />New Delhi, India</p>
                                    </div>
                                </div>
                                <div className="d-flex gap-3">
                                    <div className="text-warning"><Phone size={24} /></div>
                                    <div>
                                        <h4 className="h5 fw-bold mb-1">Call Us</h4>
                                        <p className="text-secondary mb-0">+91-98765-43210</p>
                                        <p className="text-secondary mb-0">011-23456789</p>
                                    </div>
                                </div>
                                <div className="d-flex gap-3">
                                    <div className="text-warning"><Mail size={24} /></div>
                                    <div>
                                        <h4 className="h5 fw-bold mb-1">Email</h4>
                                        <p className="text-secondary mb-0">admissions@ambition.com</p>
                                    </div>
                                </div>
                                <div className="d-flex gap-3">
                                    <div className="text-warning"><Clock size={24} /></div>
                                    <div>
                                        <h4 className="h5 fw-bold mb-1">Office Hours</h4>
                                        <p className="text-secondary mb-0">Mon - Sat: 9:00 AM - 7:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Col>

                    {/* Map & Form */}
                    <Col lg={7}>
                        <Card className="border-0 shadow-sm p-4 rounded-4">
                            <Card.Body>
                                <h3 className="mb-4 fw-bold">Send us a Message</h3>

                                {status.msg && <Alert variant={status.type} className="mb-4">{status.msg}</Alert>}

                                <Form onSubmit={handleSubmit}>
                                    <Row className="g-3 mb-3">
                                        <Col md={6}>
                                            <Form.Control
                                                type="text"
                                                placeholder="First Name"
                                                className="py-2"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                required
                                            />
                                        </Col>
                                        <Col md={6}>
                                            <Form.Control
                                                type="text"
                                                placeholder="Last Name"
                                                className="py-2"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                required
                                            />
                                        </Col>
                                    </Row>
                                    <Form.Group className="mb-3">
                                        <Form.Control
                                            type="email"
                                            placeholder="Email Address"
                                            className="py-2"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Control
                                            type="tel"
                                            placeholder="Phone Number"
                                            className="py-2"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-4">
                                        <Form.Control
                                            as="textarea"
                                            rows={5}
                                            placeholder="How can we help you?"
                                            className="py-2"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Form.Group>
                                    <Button
                                        variant="primary"
                                        size="lg"
                                        className="px-5 fw-bold w-100"
                                        type="submit"
                                        disabled={loading}
                                    >
                                        {loading ? 'Sending...' : 'Send Message'}
                                    </Button>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>

            {/* Map Embed (Placeholder) */}
            <div className="mt-5">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.406823330955!2d77.378!3d28.627!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM3JzM3LjIiTiA3N8KwMjInNDAuOCJF!5e0!3m2!1sen!2sin!4v1631234567890!5m2!1sen!2sin"
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Location Map"
                ></iframe>
            </div>
        </div>
    );
};

export default Contact;
