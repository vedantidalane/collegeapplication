import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Phone, LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navigation = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload();
  };
  return (
    <Navbar bg="white" expand="lg" sticky="top" className="shadow-sm py-3">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 text-primary">
          Ambition<span className="text-warning">Institute</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto fw-medium">
            <Nav.Link as={Link} to="/" className="mx-2 text-dark">Home</Nav.Link>
            <Nav.Link as={Link} to="/about" className="mx-2 text-dark">About Us</Nav.Link>
            <Nav.Link as={Link} to="/courses" className="mx-2 text-dark">Courses</Nav.Link>
            <Nav.Link as={Link} to="/admission" className="mx-2 text-dark">Admission</Nav.Link>
            <Nav.Link as={Link} to="/contact" className="mx-2 text-dark">Contact</Nav.Link>
            {user && user.isAdmin && (
              <Nav.Link as={Link} to="/admin" className="mx-2 text-danger fw-bold">Admin</Nav.Link>
            )}
          </Nav>

          <div className="d-flex align-items-center gap-3">
            <a href="tel:+919999999999" className="text-decoration-none text-secondary d-none d-xl-flex align-items-center gap-1 fw-semibold">
              <Phone size={18} />
              <span>+91-98765-43210</span>
            </a>
            {user ? (
              <div className="d-flex align-items-center gap-3">
                <span className="fw-semibold d-none d-md-block"><User size={18} className="me-1" /> {user.name}</span>
                <Button variant="outline-danger" className="px-3 fw-bold d-flex align-items-center gap-1" onClick={logout}>
                  <LogOut size={18} /> Logout
                </Button>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <Button as={Link} to="/login" variant="outline-primary" className="px-3 fw-bold">
                  Login
                </Button>
                <Button as={Link} to="/register" variant="primary" className="px-3 fw-bold">
                  Register
                </Button>
              </div>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
