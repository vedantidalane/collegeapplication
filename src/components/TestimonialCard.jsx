import React from 'react';
import { Card } from 'react-bootstrap';
import { Star, Quote } from 'lucide-react';

const TestimonialCard = ({ name, role, result, quote, image }) => {
  return (
    <Card className="h-100 border p-3 border-light shadow-sm">
      <Card.Body className="d-flex flex-column">
        <div className="text-warning opacity-25 mb-3">
          <Quote size={28} />
        </div>
        
        <Card.Text className="text-secondary fst-italic mb-4 flex-grow-1">
          "{quote}"
        </Card.Text>
        
        
        <div className="d-flex align-items-center gap-3">
          <img 
            src={image || "https://placehold.co/100/101828/FFF"} 
            alt={name} 
            className="rounded-circle border border-2 border-warning object-fit-cover"
            width="50"
            height="50"
          />
          <div>
            <h6 className="fw-bold text-primary mb-0">{name}</h6>
            <small className="text-muted d-block">{role}</small>
            {result && <small className="text-warning fw-bold">{result}</small>}
          </div>
        </div>
        
        <div className="d-flex gap-1 mt-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill="#f71e66ff" className="text-warning" />
          ))}
        </div>
      </Card.Body>
    </Card>
  );
};

export default TestimonialCard;
