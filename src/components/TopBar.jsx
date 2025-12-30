import React from 'react';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const TopBar = () => {
  return (
    <div className="bg-primary text-white py-2 small fw-medium">
      <Container className="d-flex justify-content-between align-items-center">
        <div className="d-none d-md-block">
          <span>🎓 India's Most Trusted Coaching Institute for JEE & NEET</span>
        </div>
        <div className="d-flex gap-3 align-items-center mx-auto mx-md-0">
          <span className="text-warning">⚡ Admissions Open for 2026 Batch</span>
          <Link to="/admission" className="text-white text-decoration-underline hover-text-warning transition-all">
            Apply Now
          </Link>
        </div>
      </Container>
    </div>
  );
};

export default TopBar;
