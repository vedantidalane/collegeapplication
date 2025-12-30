import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Target, Eye, Book, Award, UserCheck } from 'lucide-react';
import heroImage from '../assets/images/hero_banner.png'; // Using hero image as placeholder for office/campus

const About = () => {
  return (
    <div className="pt-5">
      
      <div className="bg-light py-5 mb-5">
        <Container className="text-center">
            <h1 className="display-4 fw-bold mb-3 text-primary">About Ambition Institute</h1>
            <p className="lead text-secondary mx-auto" style={{maxWidth: '700px'}}>
                Dedicated to creating the leaders of tomorrow through academic excellence.
            </p>
        </Container>
      </div>

       <Container className="pb-5">
            <Row className="align-items-center g-5 mb-5">
                <Col lg={6}>
                     <h2 className="display-6 fw-bold mb-4 text-primary">Our Philosophy</h2>
                     <p className="lead text-secondary mb-4">
                        At Ambition Institute, we believe that every student has the potential to achieve greatness. Our role is to provide the right guidance, resources, and environment to unlock that potential.
                     </p>
                     <p className="text-secondary">
                        We focus not just on rote learning but on concept clarity and application. Our unique teaching methodology ensures that students build a strong foundation for competitive exams.
                     </p>
                </Col>
                <Col lg={6}>
                     <img src={heroImage} alt="Classroom" className="img-fluid rounded-4 shadow-lg w-100 object-fit-cover" style={{height: '400px'}} />
                </Col>
            </Row>

            {/* Mission Vision Grid */}
            <Row className="g-4 mb-5 text-center">
                 <Col md={4}>
                    <Card className="h-100 border-light shadow-sm py-4 px-3 rounded-4">
                        <Card.Body>
                            <div className="text-warning mb-3 d-flex justify-content-center"><Target size={48} /></div>
                            <h3 className="h4 fw-bold mb-3">Our Mission</h3>
                            <p className="text-muted">To provide high-quality education that is accessible to all aspiring students, fostering a culture of academic excellence.</p>
                        </Card.Body>
                    </Card>
                 </Col>
                 <Col md={4}>
                    <Card className="h-100 border-light shadow-sm py-4 px-3 rounded-4">
                        <Card.Body>
                            <div className="text-warning mb-3 d-flex justify-content-center"><Eye size={48} /></div>
                            <h3 className="h4 fw-bold mb-3">Our Vision</h3>
                            <p className="text-muted">To be the most trusted coaching institute in the country for JEE and NEET, known for our integrity and results.</p>
                        </Card.Body>
                    </Card>
                 </Col>
                 <Col md={4}>
                    <Card className="h-100 border-light shadow-sm py-4 px-3 rounded-4">
                        <Card.Body>
                            <div className="text-warning mb-3 d-flex justify-content-center"><Book size={48} /></div>
                            <h3 className="h4 fw-bold mb-3">Methodology</h3>
                            <p className="text-muted">A systematic approach with regular testing, personalized feedback loops, and 24/7 doubt clearing support.</p>
                        </Card.Body>
                    </Card>
                 </Col>
            </Row>

            {/* Director's Message */}
            <div className="bg-primary bg-opacity-10 rounded-4 p-5 mb-5">
                <Row className="align-items-center g-4">
                    <Col md={3} className="text-center">
                        <div className="mx-auto bg-white p-1 rounded-circle shadow-sm" style={{width: '180px', height: '180px'}}>
                             <img src="https://placehold.co/200x200/101828/FFF?text=Director" className="rounded-circle w-100 h-100 object-fit-cover" alt="Director" />
                        </div>
                    </Col>
                    <Col md={9}>
                        <h3 className="fw-bold mb-3">Director's Message</h3>
                        <p className="text-dark fst-italic mb-3">
                            "Success is not just about hard work; it's about smart work in the right direction. At Ambition, we provide that direction. Our goal is to empower students with the knowledge and confidence to conquer any challenge."
                        </p>
                        <h5 className="fw-bold text-primary mb-0">Dr. S.K. Verma</h5>
                        <small className="text-muted">Founder & Director (Ph.D. Physics)</small>
                    </Col>
                </Row>
            </div>
       </Container>
    </div>
  );
};

export default About;
