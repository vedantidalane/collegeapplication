import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Admission from './pages/Admission';
import About from './pages/About';
import Contact from './pages/Contact';
import TopBar from './components/TopBar';
import FloatingActions from './components/FloatingActions';

import AdminDashboard from './pages/AdminDashboard';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const App = () => {
  return (
    <div className="app d-flex flex-column min-vh-100">
      <ScrollToTop />
      <TopBar />
      <Navbar />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/contact" element={<Contact />} />
         
          <Route path="/forgotpassword" element={<ForgotPassword />} />
          <Route path="/resetpassword/:token" element={<ResetPassword />} />
          <Route path="/admin" element={<AdminDashboard />} />
          {/* Reuse Home for Testimonials or create specific page if needed, pointing to Home for now as it has testimonials */}
          <Route path="/testimonials" element={<Home />} />
        </Routes>
      </main>
      <FloatingActions />
      <Footer />
    </div>
  );
};

export default App;
