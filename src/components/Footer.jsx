import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 mt-auto">
      <div className="container pb-4">
        <div className="row g-4">
          {/* Brand Column */}
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="text-decoration-none text-white d-block mb-3">
              <h3 className="fw-bold mb-0">Ambition<span className="text-warning">Institute</span></h3>
            </Link>
            <p className="text-white-50 mb-4">
              Empowering students to achieve their dreams in JEE & NEET examinations through improved teaching methodologies and personalized mentorship.
            </p>
            <div className="d-flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <a key={index} href="#" className="text-white bg-white bg-opacity-10 p-2 rounded-circle hover-opacity-75 transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="col-lg-2 col-md-3 col-6">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled d-flex flex-column gap-2 text-white-50">
              <li><Link to="/about" className="text-reset text-decoration-none hover-text-warning">About Us</Link></li>
              <li><Link to="/courses" className="text-reset text-decoration-none hover-text-warning">All Courses</Link></li>
              <li><Link to="/admission" className="text-reset text-decoration-none hover-text-warning">Admission Process</Link></li>
              <li><Link to="/testimonials" className="text-reset text-decoration-none hover-text-warning">Success Stories</Link></li>
              <li><Link to="/contact" className="text-reset text-decoration-none hover-text-warning">Contact Us</Link></li>
            </ul>
          </div>
          
          {/* Courses */}
          <div className="col-lg-3 col-md-3 col-6">
            <h5 className="fw-bold mb-3">Our Courses</h5>
            <ul className="list-unstyled d-flex flex-column gap-2 text-white-50">
              <li><Link to="/courses" className="text-reset text-decoration-none hover-text-warning">JEE Main + Advanced (11th)</Link></li>
              <li><Link to="/courses" className="text-reset text-decoration-none hover-text-warning">NEET Medical (11th)</Link></li>
              <li><Link to="/courses" className="text-reset text-decoration-none hover-text-warning">JEE Main + Advanced (12th)</Link></li>
              <li><Link to="/courses" className="text-reset text-decoration-none hover-text-warning">NEET Medical (12th)</Link></li>
              <li><Link to="/courses" className="text-reset text-decoration-none hover-text-warning">Foundation Courses</Link></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3">Contact Info</h5>
            <ul className="list-unstyled d-flex flex-column gap-3 text-white-50">
              <li className="d-flex gap-2">
                <MapPin size={20} className="flex-shrink-0 text-warning" />
                <span>123 Education Hub, Knowledge Park, New Delhi, India</span>
              </li>
              <li className="d-flex gap-2">
                <Phone size={20} className="flex-shrink-0 text-warning" />
                <span>+91-98765-43210</span>
              </li>
              <li className="d-flex gap-2">
                <Mail size={20} className="flex-shrink-0 text-warning" />
                <span>admissions@ambition.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="border-top border-secondary py-3 text-center text-white-50 small">
        <p className="mb-0">&copy; {new Date().getFullYear()} Ambition Institute. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
