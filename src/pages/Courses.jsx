import React, { useState } from 'react';
import { Container, Row, Col, Button, ButtonGroup } from 'react-bootstrap';
import CourseCard from '../components/CourseCard';
// Images
import jeeImage from '../assets/images/jee_coaching.png';
import neetImage from '../assets/images/neet_coaching.png';


const Courses = () => {
  const [filter, setFilter] = useState('All');

  const coursesData = [
    { id: 1, title: 'JEE Main + Advanced', classLevel: '12th', duration: '1 Year', price: '₹ 45,000', category: 'JEE', image: jeeImage },
    { id: 2, title: 'NEET Medical Premier', classLevel: '11th', duration: '2 Years', price: '₹ 85,000', category: 'NEET', image: neetImage },
    { id: 3, title: 'JEE Main Only', classLevel: '12th', duration: '1 Year', price: '₹ 35,000', category: 'JEE', image: jeeImage },
    { id: 4, title: 'NEET Dropper Batch', classLevel: '13th', duration: '1 Year', price: '₹ 40,000', category: 'NEET', image: neetImage },
    { id: 5, title: 'Foundation Builder', classLevel: '9th', duration: '1 Year', price: '₹ 25,000', category: 'Foundation',image:neetImage},
    { id: 6, title: 'Olympiad Prep', classLevel: '10th', duration: '6 Months', price: '₹ 15,000', category: 'Foundation',image:neetImage },
  ];

  const filteredCourses = filter === 'All' 
    ? coursesData 
    : coursesData.filter(course => course.category === filter);

  return (
    <div className="py-5">
      <div className="bg-light py-5 mb-5">
        <Container className="text-center">
            <h1 className="display-4 fw-bold mb-3 text-primary">Our Programs</h1>
            <p className="lead text-secondary mx-auto" style={{maxWidth: '700px'}}>
                Structured learning paths designed by experts to help you crack the toughest competitive exams with ease.
            </p>
        </Container>
      </div>

      <Container>
        {/* Filters */}
        <div className="d-flex justify-content-center mb-5">
            <ButtonGroup>
                {['All', 'JEE', 'NEET', 'Foundation'].map(cat => (
                    <Button 
                        key={cat}
                        variant={filter === cat ? 'primary' : 'outline-primary'}
                        onClick={() => setFilter(cat)}
                        className="px-4 py-2 fw-semibold"
                    >
                        {cat}
                    </Button>
                ))}
            </ButtonGroup>
        </div>

        {/* Course Grid */}
        <Row className="g-4">
            {filteredCourses.map(course => (
                <Col lg={4} md={6} key={course.id}>
                    <CourseCard {...course} />
                </Col>
            ))}
        </Row>
      </Container>
    </div>
  );
};

export default Courses;
