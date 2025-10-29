import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: <MapPin size={24} />,
      title: "Visit Us",
      details: ["123 Fashion Street", "Textile District", "Mumbai, Maharashtra 400001"]
    },
    {
      icon: <Phone size={24} />,
      title: "Call Us",
      details: ["+91 98765 43210", "+91 98765 43211", "Toll Free: 1800-123-4567"]
    },
    {
      icon: <Mail size={24} />,
      title: "Email Us",
      details: ["info@elegancetextiles.com", "orders@elegancetextiles.com", "support@elegancetextiles.com"]
    },
    {
      icon: <Clock size={24} />,
      title: "Business Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 9:00 AM - 4:00 PM", "Sunday: Closed"]
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section 
        className="section-padding parallax d-flex align-items-center"
        style={{
          background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.pexels.com/photos/6765319/pexels-photo-6765319.jpeg?auto=compress&cs=tinysrgb&w=1920") center/cover',
          minHeight: '60vh',
          color: 'white'
        }}
      >
        <Container>
          <Row>
            <Col lg={8} className="mx-auto text-center">
              <h1 className="display-4 mb-4" data-aos="fade-up">Contact Us</h1>
              <p className="lead" data-aos="fade-up" data-aos-delay="100">
                Get in touch with our team for inquiries, orders, or custom solutions
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding">
        <Container>
          <Row>
            <Col lg={8} className="mb-5">
              <Card className="card-custom" data-aos="fade-right">
                <Card.Body className="p-5">
                  <h3 className="mb-4">Send us a Message</h3>
                  <Form onSubmit={handleSubmit}>
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Full Name *</Form.Label>
                          <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter your full name"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Email Address *</Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter your email"
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Phone Number</Form.Label>
                          <Form.Control
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="Enter your phone number"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Subject *</Form.Label>
                          <Form.Control
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleInputChange}
                            required
                            placeholder="What is this regarding?"
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                    <Form.Group className="mb-4">
                      <Form.Label>Message *</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={5}
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        placeholder="Tell us more about your requirements..."
                      />
                    </Form.Group>
                    <Button type="submit" className="btn-custom">
                      <Send size={16} className="me-2" />
                      Send Message
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
            
            <Col lg={4}>
              <div className="contact-info" data-aos="fade-left">
                <h4 className="mb-4">Get in Touch</h4>
                {contactInfo.map((info, index) => (
                  <div key={index} className="contact-item">
                    {info.icon}
                    <div>
                      <h6 className="mb-2">{info.title}</h6>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="mb-1 small">{detail}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Map Section */}
      <section className="section-padding" style={{ background: 'var(--light-gray)' }}>
        <Container>
          <Row>
            <Col>
              <h2 className="section-title" data-aos="fade-up">Find Our Store</h2>
              <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
                Visit our flagship store for a hands-on experience with our textile collections
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <Card className="card-custom" data-aos="fade-up">
                <Card.Body className="p-0">
                  <div 
                    style={{ 
                      height: '400px', 
                      background: 'linear-gradient(45deg, var(--primary-teal), var(--primary-burgundy))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white'
                    }}
                  >
                    <div className="text-center">
                      <MapPin size={64} className="mb-3" />
                      <h4>Interactive Map</h4>
                      <p>Visit us at our Mumbai flagship store</p>
                      <p className="small">123 Fashion Street, Textile District, Mumbai</p>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto">
              <h2 className="section-title" data-aos="fade-up">Frequently Asked Questions</h2>
              <div data-aos="fade-up" data-aos-delay="100">
                <Card className="card-custom mb-3">
                  <Card.Body>
                    <h5>What are your minimum order quantities?</h5>
                    <p className="text-muted mb-0">
                      For retail customers, there's no minimum order. For wholesale orders, 
                      minimum quantities vary by product category. Contact us for specific requirements.
                    </p>
                  </Card.Body>
                </Card>
                
                <Card className="card-custom mb-3">
                  <Card.Body>
                    <h5>Do you offer international shipping?</h5>
                    <p className="text-muted mb-0">
                      Yes, we ship worldwide. Shipping costs and delivery times vary by destination. 
                      Express shipping options are available for urgent orders.
                    </p>
                  </Card.Body>
                </Card>
                
                <Card className="card-custom mb-3">
                  <Card.Body>
                    <h5>Can I request custom designs?</h5>
                    <p className="text-muted mb-0">
                      Absolutely! We offer custom design services. Share your requirements 
                      with our design team, and we'll create something unique for you.
                    </p>
                  </Card.Body>
                </Card>
                
                <Card className="card-custom">
                  <Card.Body>
                    <h5>What is your return policy?</h5>
                    <p className="text-muted mb-0">
                      We offer a 30-day return policy for most items. Custom orders and 
                      personalized items are non-returnable. See our full policy for details.
                    </p>
                  </Card.Body>
                </Card>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section 
        className="section-padding parallax"
        style={{
          background: 'linear-gradient(rgba(139,21,56,0.9), rgba(44,95,93,0.9)), url("https://images.pexels.com/photos/6764454/pexels-photo-6764454.jpeg?auto=compress&cs=tinysrgb&w=1920") center/cover',
          color: 'white'
        }}
      >
        <Container>
          <Row>
            <Col className="text-center" data-aos="fade-up">
              <h2 className="mb-4">Ready to Start Your Order?</h2>
              <p className="lead mb-4">
                Explore our collections or contact us for custom solutions
              </p>
              <a href="/collections" className="btn-custom me-3">
                Browse Collections
              </a>
              <a href="/services" className="btn-custom">
                Our Services
              </a>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Contact;