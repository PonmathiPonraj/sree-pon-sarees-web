import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Instagram, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="footer-custom">
      <Container>
        <Row>
          <Col lg={4} md={6} className="mb-4">
            <h5>Sree Pon Sarees</h5>
            <p className="mb-3">
              Quality and affordability woven together since 2011,<br />
              where experience meets trust.
            </p>
            <div className="social-links">
              <a href="https://www.instagram.com/sree_pon_sarees/" 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 aria-label="Instagram"
                 className="me-3">
                <Instagram size={20} />
              </a>
              <a href="https://wa.me/+919080545394" 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 aria-label="WhatsApp"
                 className="me-3 whatsapp-icon">
                <MessageCircle size={20} strokeWidth={1.5} className="whatsapp-svg" />
              </a>
              <a href="mailto:sreeponsarees2011@gmail.com" 
                 aria-label="Email"
                 className="me-3">
                <Mail size={20} />
              </a>
            </div>
          </Col>
          
          <Col lg={2} md={6} className="mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/collections">Collections</a></li>
              <li><a href="/offers">Offers</a></li>
            </ul>
          </Col>
          
          <Col lg={3} md={6} className="mb-4">
            <h5>Collections</h5>
            <ul className="list-unstyled">
              <li><a href="/collections/sarees">Sarees</a></li>
              <li><a href="/collections/tops">Tops</a></li>
              <li><a href="/collections/chudithars">Chudithars</a></li>
              <li><a href="/collections/shirts">Shirts</a></li>
            </ul>
          </Col>
          
          <Col lg={3} md={6} className="mb-4">
            <h5>Contact Info</h5>
            <div className="contact-item mb-2 d-flex">
              <div className="flex-shrink-0">
                <MapPin size={16} className="me-2 mt-1" />
              </div>
              <div className="flex-grow-1">
                <div className="text-break">1A, Nadar Nandhavana Street,</div>
                <div className="text-break">Near Sakthi Mariamman Temple,</div>
                <div className="text-break">Kalaimagal School Road,</div>
                <div className="text-break">Thiruthangal - 626 130</div>
              </div>
            </div>
            <div className="contact-item mb-2 d-flex">
              <div className="flex-shrink-0">
                <Phone size={16} className="me-2 mt-1" />
              </div>
              <div className="flex-grow-1">
                <span>+91 90805 45394</span>
              </div>
            </div>
            <div className="contact-item d-flex">
              <div className="flex-shrink-0">
                <Mail size={16} className="me-2 mt-1" />
              </div>
              <div className="flex-grow-1">
                <span className="text-break">sreeponsarees2011@gmail.com</span>
              </div>
            </div>
          </Col>
        </Row>
        
        <hr className="my-4" style={{ borderColor: 'rgba(255,255,255,0.2)' }} />
        
        <Row className="mb-3">
          <Col className="text-center">
            <div className="footer-links">
              <a href="/privacy-policy" className="text-white-50 me-3">Privacy Policy</a>
              <span className="text-white-50 mx-2">|</span>
              <a href="/terms-of-service" className="text-white-50 me-3">Terms of Service</a>
              <span className="text-white-50 mx-2">|</span>
              <a href="/return-policy" className="text-white-50">Return Policy</a>
            </div>
          </Col>
        </Row>
        
        <Row>
          <Col className="text-center">
            <p className="mb-0 text-white-50">
              &copy; 2025 Sree Pon Sarees. All Rights Reserved. Excellence in textiles since 2011.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;