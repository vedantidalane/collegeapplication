import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import heroImage from '../assets/images/hero_banner.png';

const Hero = () => {
  return (
    <section className="position-relative py-5 overflow-hidden" style={{ minHeight: '500px', background: 'linear-gradient(135deg, #f0f4ff 0%, #ffffff 100%)' }}>
      <div className="container py-lg-4">
        <div className="row align-items-center g-3">
          <div className="col-lg-7 animate-fade-in pe-lg-5">
            <span className="badge bg-warning bg-opacity-10 text-warning border border-warning border-opacity-25 rounded-pill px-3 py-2 mb-2">
              New Batches Starting Soon
            </span>
            <h1 className="display-5 fw-bolder mb-3 text-dark lh-sm">
              Crack <span className="text-warning">JEE & NEET</span> With India's Top Faculty
            </h1>
            <p className="lead text-secondary mb-3 fs-6">
              Join the league of toppers. Comprehensive study material, expert guidance, and personalized mentorship for Class 11th & 12th.
            </p>
            
            <div className="d-flex flex-wrap gap-3 mb-4 text-small">
              <div className="d-flex align-items-center gap-1">
                <CheckCircle size={18} className="text-warning" />
                <span className="fw-semibold small">Proven Track Record</span>
              </div>
              <div className="d-flex align-items-center gap-1">
                <CheckCircle size={18} className="text-warning" />
                <span className="fw-semibold small">Expert Faculty</span>
              </div>
              <div className="d-flex align-items-center gap-1">
                <CheckCircle size={18} className="text-warning" />
                <span className="fw-semibold small">Doubt Clearing</span>
              </div>
            </div>
            
            <div className="d-flex gap-3">
              <Link to="/courses" className="btn btn-primary px-4 fw-bold d-flex align-items-center gap-2">
                Explore Courses <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn btn-outline-primary px-4 fw-bold">
                Talk to Counselor
              </Link>
            </div>
          </div>
          
          <div className="col-lg-5 position-relative mt-4 mt-lg-0">
             <div className="card border-0 shadow-lg overflow-hidden rounded-4">
                <img src={heroImage} alt="Classroom" className="card-img-top object-fit-cover" style={{height: '160px'}} />
                <div className="card-body p-3 bg-white">
                    <h5 className="fw-bold mb-1">Book Free Counselling</h5>
                    <p className="text-secondary small mb-3">Get a roadmap to your dream college</p>
                    
                    <form onSubmit={(e) => e.preventDefault()}>
                      <div className="mb-2">
                        <input type="text" className="form-control form-control-sm" placeholder="Student Name" required />
                      </div>
                      <div className="mb-2">
                        <input type="tel" className="form-control form-control-sm" placeholder="Mobile Number" required />
                      </div>
                      <div className="mb-3">
                        <select className="form-select form-select-sm" required defaultValue="">
                          <option value="" disabled>Select Course</option>
                          <option value="jee">JEE Main + Adv</option>
                          <option value="neet">NEET Medical</option>
                          <option value="foundation">Foundation (10th)</option>
                        </select>
                      </div>
                      <button type="submit" className="btn btn-primary w-100 fw-bold py-2 btn-sm">
                        Request Callback
                      </button>
                    </form>
                </div>
             </div>
             {/* Decorative blob or effect could go here */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
