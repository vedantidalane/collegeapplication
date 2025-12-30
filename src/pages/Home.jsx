import React from 'react';
import Hero from '../components/Hero';
import CourseCard from '../components/CourseCard';
import TestimonialCard from '../components/TestimonialCard';
import { Award, Users, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card } from 'react-bootstrap';
import jeeImage from '../assets/images/jee_coaching.png';
import neetImage from '../assets/images/neet_coaching.png';


const Home = () => {
    // Data with generated images
    const courses = [
        { id: 1, title: 'JEE Advanced Mastery', classLevel: '12th', duration: '1 Year', price: '₹ 45,000', category: 'JEE', image: jeeImage },
        { id: 2, title: 'NEET Medical Premier', classLevel: '11th', duration: '2 Years', price: '₹ 85,000', category: 'NEET', image: neetImage },
        { id: 3, title: 'Foundation Builder', classLevel: '10th', duration: '1 Year', price: '₹ 30,000', category: 'Foundation' },
    ];

    const testimonials = [
        { id: 1, name: 'Rahul Kumar', role: 'Student', result: 'AIR 45 - JEE Adv', quote: 'The faculty here provided me with the roadmap I needed to crack JEE. The doubt clearing sessions were a lifesaver.' },
        { id: 2, name: 'Priya Sharma', role: 'Student', result: 'AIR 120 - NEET', quote: 'Structured syllabus coverage and regular mock tests helped me boost my confidence and speed for the NEET exam.' },
        { id: 3, name: 'Amit Singh', role: 'Parent', result: '', quote: 'I saw a significant improvement in my son’s performance after joining Amibition Institute. Highly recommended.' },
    ];

  return (
    <>
      <Hero />
      
      {/* Features Section */}
      <section className="py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold display-6 mb-3">Why Choose Ambition Institute?</h2>
            <p className="text-muted col-lg-8 mx-auto">We don't just teach; we mentor. Our proven methodology has helped thousands of students achieve their dreams.</p>
          </div>
          
          <Row className="g-4">
            <Col md={4}>
              <div className="text-center p-4 h-100 rounded-4 hover-bg-light transition-all">
                <div className="d-inline-flex align-items-center justify-content-center bg-primary bg-opacity-10 text-primary rounded-circle p-3 mb-4">
                    <Award size={32} />
                </div>
                <h4 className="fw-bold mb-3">Top Rankers</h4>
                <p className="text-secondary mb-0">Consistent results in JEE & NEET with AIR top 100 rankers producing every year from our classroom programs.</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="text-center p-4 h-100 rounded-4 hover-bg-light transition-all">
                <div className="d-inline-flex align-items-center justify-content-center bg-primary bg-opacity-10 text-primary rounded-circle p-3 mb-4">
                    <Users size={32} />
                </div>
                <h4 className="fw-bold mb-3">Expert Faculty</h4>
                <p className="text-secondary mb-0">Learn from IITians, NITians, and qualified doctors with 10+ years of teaching experience and deep subject knowledge.</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="text-center p-4 h-100 rounded-4 hover-bg-light transition-all">
                <div className="d-inline-flex align-items-center justify-content-center bg-primary bg-opacity-10 text-primary rounded-circle p-3 mb-4">
                    <BookOpen size={32} />
                </div>
                <h4 className="fw-bold mb-3">Comprehensive Material</h4>
                <p className="text-secondary mb-0">Scientifically designed study material, Daily Practice Papers (DPPs), and an exhaustive All India Test Series.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Popular Courses */}
      <section className="py-5 bg-light">
        <Container>
          <div className="d-flex flex-wrap justify-content-between align-items-end mb-5">
            <div>
                 <h2 className="fw-bold display-6 mb-2">Popular Courses</h2>
                 <p className="text-muted mb-0">Handpicked courses to accelerate your preparation</p>
            </div>
            <Link to="/courses" className="btn btn-outline-primary px-4 fw-semibold">View All Courses</Link>
          </div>
          
          <Row className="g-4">
            {courses.map(course => (
                <Col lg={4} md={6} key={course.id}>
                    <CourseCard {...course} />
                </Col>
            ))}
          </Row>
        </Container>
      </section>

       {/* Achievements Banner */}
       <section className="py-5">
        <Container>
            <div className="bg-primary rounded-4 p-5 text-white text-center position-relative overflow-hidden">
                <div className="position-relative z-1">
                    <h2 className="display-6 fw-bold mb-5">Our Achievements Speak For Us</h2>
                    <Row className="g-4 justify-content-center">
                        <Col md={3} xs={6}>
                            <div className="display-4 fw-bold text-warning mb-1">1000+</div>
                            <div className="h6 opacity-75">IIT Selections</div>
                        </Col>
                        <Col md={3} xs={6}>
                            <div className="display-4 fw-bold text-warning mb-1">500+</div>
                            <div className="h6 opacity-75">Medical Seats</div>
                        </Col>
                        <Col md={3} xs={6}>
                            <div className="display-4 fw-bold text-warning mb-1">50+</div>
                            <div className="h6 opacity-75">Top 100 AIR</div>
                        </Col>
                        <Col md={3} xs={6}>
                            <div className="display-4 fw-bold text-black mb-1">20+</div>
                            <div className="h6 opacity-75">Years Legacy</div>
                        </Col>
                    </Row>
                </div>
                {/* Decorative circle */}
                <div className="position-absolute top-0 start-0 translate-middle rounded-circle bg-white opacity-10" style={{width: '300px', height: '300px'}}></div>
                <div className="position-absolute bottom-0 end-0 translate-middle-x rounded-circle bg-warning opacity-10" style={{width: '200px', height: '200px'}}></div>
            </div>
        </Container>
       </section>

      {/* Testimonials */}
      <section className="py-5 bg-light">
        <Container>
            <div className="text-center mb-5">
                <h2 className="fw-bold display-6 mb-3">Success Stories</h2>
                <p className="text-muted">Hear from our students who made it to their dream colleges.</p>
            </div>
            <Row className="g-4">
                {testimonials.map(t => (
                    <Col lg={4} md={6} key={t.id}>
                        <TestimonialCard {...t} />
                    </Col>
                ))}
            </Row>
        </Container>
      </section>
    </>
  );
};

export default Home;
