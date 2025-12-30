import React, { useEffect, useState } from 'react';
import { Container, Table, Spinner, Alert, Card } from 'react-bootstrap';
import { getAllEnquiries } from '../services/api';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const [enquiries, setEnquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (!token || !user || !user.isAdmin) {
            navigate('/login');
            return;
        }

        const fetchEnquiries = async () => {
            try {
                const data = await getAllEnquiries(token);
                if (Array.isArray(data)) {
                    setEnquiries(data);
                } else {
                    setError(data.message || 'Failed to fetch enquiries');
                }
            } catch (err) {
                setError('Server error. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchEnquiries();
    }, [token, user, navigate]);

    if (loading) {
        return (
            <Container className="py-5 text-center">
                <Spinner animation="border" variant="primary" />
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <Card className="shadow-sm border-0 rounded-4">
                <Card.Body className="p-4">
                    <h2 className="fw-bold mb-4 text-primary">Admin Dashboard - Enquiries</h2>
                    {error && <Alert variant="danger">{error}</Alert>}

                    <div className="table-responsive">
                        <Table striped bordered hover className="mt-2">
                            <thead className="bg-primary text-white">
                                <tr>
                                    <th>Date</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Message</th>
                                </tr>
                            </thead>
                            <tbody>
                                {enquiries.map((enquiry) => (
                                    <tr key={enquiry._id}>
                                        <td>{new Date(enquiry.createdAt).toLocaleDateString()}</td>
                                        <td>{enquiry.name}</td>
                                        <td>{enquiry.email}</td>
                                        <td>{enquiry.phone}</td>
                                        <td>{enquiry.message}</td>
                                    </tr>
                                ))}
                                {enquiries.length === 0 && !error && (
                                    <tr>
                                        <td colSpan="5" className="text-center">No enquiries found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </Table>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default AdminDashboard;
