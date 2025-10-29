import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="footer-custom">
      <Container>
        <Row>
          <Col lg={4} md={6} className="mb-4">
            <h5>Sree Pon Sarees</h5>
            <p className="mb-3">
              Crafting beautiful textiles with passion and precision. 
              Your trusted partner for premium quality fabrics and garments.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </Col>
          
          <Col lg={2} md={6} className="mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/gallery">Gallery</a></li>
              <li><a href="/collections">Collections</a></li>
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
            <div className="contact-item mb-2">
              <MapPin size={16} className="me-2" />
              <span>123 Fashion Street, Textile City</span>
            </div>
            <div className="contact-item mb-2">
              <Phone size={16} className="me-2" />
              <span>+91 98765 43210</span>
            </div>
            <div className="contact-item">
              <Mail size={16} className="me-2" />
              <span>info@elegancetextiles.com</span>
            </div>
          </Col>
        </Row>
        
        <hr className="my-4" style={{ borderColor: 'rgba(255,255,255,0.2)' }} />
        
        <Row>
          <Col className="text-center">
            <p className="mb-0">
              &copy; 2025 Sree Pon Sarees. All rights reserved. 
              Made with ❤️ for textile enthusiasts.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;