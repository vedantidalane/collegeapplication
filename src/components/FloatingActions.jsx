import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const FloatingActions = () => {
  return (
    <div className="position-fixed bottom-0 end-0 p-4 z-3 d-flex flex-column gap-3">
      {/* WhatsApp Button */}
      <a 
        href="#" 
        className="btn btn-success rounded-circle shadow-lg d-flex align-items-center justify-content-center p-0 transition-all hover-scale" 
        style={{width: '60px', height: '60px'}}
        title="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
      
      {/* Call Button */}
      <a 
        href="tel:+919876543210" 
        className="btn btn-primary rounded-circle shadow-lg d-flex align-items-center justify-content-center p-0 transition-all hover-scale"
        style={{width: '60px', height: '60px'}}
        title="Call Us Now"
      >
        <Phone size={24} />
      </a>
    </div>
  );
};

export default FloatingActions;
