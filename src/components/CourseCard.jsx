import React from 'react';
import { Card, Badge, Button } from 'react-bootstrap';
import { Clock, BookOpen, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CourseCard = ({ title, category, classLevel, duration, price, image }) => {
  return (
    <Card className="h-100 border-0 shadow-sm overflow-hidden hover-shadow transition-all">
      <div className="position-relative" style={{ height: '200px' }}>
        <Card.Img variant="top" src={image || "https://placehold.co/600x400/101828/FFF"} className="h-100 object-fit-cover" />
        <Badge bg="white" text="primary" className="position-absolute top-0 end-0 m-3 fw-bold shadow-sm">
          {category}
        </Badge>
      </div>
      
      <Card.Body className="d-flex flex-column p-4">
        <Card.Title className="fw-bold mb-1 text-primary">{title}</Card.Title>
        <Card.Subtitle className="mb-3 text-muted">Class {classLevel}</Card.Subtitle>
        
        <div className="d-flex gap-3 mb-4 text-secondary small">
          <div className="d-flex align-items-center gap-1">
            <Clock size={16} />
            <span>{duration}</span>
          </div>
          <div className="d-flex align-items-center gap-1">
            <BookOpen size={16} />
            <span>Live + Recorded</span>
          </div>
        </div>
        
        <div className="mt-auto d-flex align-items-center justify-content-between pt-3 border-top">
          <h5 className="mb-0 fw-bold text-dark">{price}</h5>
          <Button as={Link} to="/courses" variant="link" className="text-decoration-none p-0 fw-semibold d-flex align-items-center gap-1">
            View Details <ChevronRight size={16} />
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default CourseCard;
