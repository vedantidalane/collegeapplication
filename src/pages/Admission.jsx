import React from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';

const Admission = () => {
  return (
    <div className="pt-5">
      
      {/* Header */}
      <div className="bg-primary py-5 mb-5 text-white">
        <Container className="text-center">
            <h1 className="display-4 fw-bold mb-3">Admission Process</h1>
            <p className="lead opacity-75 mx-auto" style={{maxWidth: '600px'}}>
                Join the Ambition family in 4 simple steps. Your journey to success begins here.
            </p>
        </Container>
      </div>
      <Container className="pb-5">
        <Row className="justify-content-between g-5">
            <Col lg={7}>
                 <div className="d-flex gap-4 mb-4">
                    <div className="flex-shrink-0 d-flex align-items-center justify-content-center bg-warning text-white rounded-circle fw-bold fs-4" style={{width: '60px', height: '60px'}}>1</div>
                    <div>
                        <h3 className="h4 fw-bold mb-2">Fill Application Form</h3>
                        <p className="text-secondary">Submit your details online or visit our center to fill the application form. We require basic academic history and personal details.</p>
                    </div>
                 </div>
                 <div className="d-flex gap-4 mb-4">
                    <div className="flex-shrink-0 d-flex align-items-center justify-content-center bg-primary text-white rounded-circle fw-bold fs-4" style={{width: '60px', height: '60px'}}>2</div>
                    <div>
                        <h3 className="h4 fw-bold mb-2">Entrance Test (ASAT)</h3>
                        <p className="text-secondary">Appear for the Ambition Scholarship Admission Test. This test helps us evaluate your current aptitude and offers scholarships up to 100%.</p>
                    </div>
                 </div>
                 <div className="d-flex gap-4 mb-4">
                    <div className="flex-shrink-0 d-flex align-items-center justify-content-center bg-primary text-white rounded-circle fw-bold fs-4" style={{width: '60px', height: '60px'}}>3</div>
                    <div>
                        <h3 className="h4 fw-bold mb-2">Counselling Session</h3>
                        <p className="text-secondary">Get expert advice on course selection based on your ASAT performance and long-term goals. Parents are encouraged to join.</p>
                    </div>
                 </div>
                 <div className="d-flex gap-4 mb-4">
                    <div className="flex-shrink-0 d-flex align-items-center justify-content-center bg-primary text-white rounded-circle fw-bold fs-4" style={{width: '60px', height: '60px'}}>4</div>
                    <div>
                        <h3 className="h4 fw-bold mb-2">Fee Payment & Onboarding</h3>
                        <p className="text-secondary">Complete the fee payment process to confirm your seat. Receive your study kit and batch schedule immediately.</p>
                    </div>
                 </div>
            </Col>

            {/* Side Form */}
            <Col lg={5}>
                <Card className="border-0 shadow-lg rounded-4">
                    <Card.Body className="p-4 p-lg-5">
                        <h3 className="text-center fw-bold mb-4">Enroll Online</h3>
                        <Form>
                             <Form.Group className="mb-3">
                                <Form.Label className="fw-medium">Student Name</Form.Label>
                                <Form.Control type="text" placeholder="Enter Full Name" size="lg" />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-medium">Mobile Number</Form.Label>
                                <Form.Control type="tel" placeholder="10 Digit Mobile Number" size="lg" />
                            </Form.Group>
                             <Form.Group className="mb-4">
                                <Form.Label className="fw-medium">Class</Form.Label>
                                <Form.Select size="lg">
                                    <option>Select Current Class</option>
                                    <option>10th to 11th Moving</option>
                                     <option>11th to 12th Moving</option>
                                     <option>12th Pass</option>
                                </Form.Select>
                            </Form.Group>
                            <Button variant="primary" size="lg" className="w-100 fw-bold">Register for ASAT</Button>
                        </Form>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Admission;
