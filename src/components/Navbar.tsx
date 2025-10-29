import React, { useState, useEffect } from 'react';
import { Navbar, Nav, NavDropdown, Container } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/icon.png';

const CustomNavbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Navbar 
      expand="lg" 
      fixed="top" 
      className={`navbar-custom ${scrolled ? 'scrolled' : ''}`}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <img src={logo} alt="Sree Pon Sarees Logo" style={{ height: '52px', width: 'auto', marginRight: '8px' }} />
          Sree Pon Sarees
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link 
              as={Link} 
              to="/" 
              className={location.pathname === '/' ? 'active' : ''}
            >
              Home
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/about"
              className={location.pathname === '/about' ? 'active' : ''}
            >
              About
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/gallery"
              className={location.pathname === '/gallery' ? 'active' : ''}
            >
              Gallery
            </Nav.Link>
            
            <NavDropdown title="Collections" id="collections-dropdown">
              <NavDropdown.Item as={Link} to="/collections/sarees">
                Sarees
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/collections/tops">
                Tops
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/collections/chudithars">
                Chudithars
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/collections/shirts">
                Shirts
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/collections/leggings">
                Leggings
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/collections/shawls">
                Shawls
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={Link} to="/collections">
                View All Collections
              </NavDropdown.Item>
            </NavDropdown>
            
            <Nav.Link 
              as={Link} 
              to="/offers"
              className={location.pathname === '/offers' ? 'active' : ''}
            >
              Offers
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/services"
              className={location.pathname === '/services' ? 'active' : ''}
            >
              Services
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/blog"
              className={location.pathname === '/blog' ? 'active' : ''}
            >
              Blog
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/contact"
              className={location.pathname === '/contact' ? 'active' : ''}
            >
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;