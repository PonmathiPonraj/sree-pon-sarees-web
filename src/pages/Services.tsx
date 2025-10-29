import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Scissors, Truck, RefreshCw, Palette, Users, Award } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: "Custom Tailoring",
      description: "Expert tailoring services for perfect fit and personalized designs",
      icon: <Scissors size={50} />,
      features: ["Perfect Measurements", "Personal Consultation", "Quality Assurance", "Timely Delivery"]
    },
    {
      title: "Design Consultation",
      description: "Professional design advice and fabric selection guidance",
      icon: <Palette size={50} />,
      features: ["Color Matching", "Style Guidance", "Fabric Selection", "Trend Analysis"]
    },
    {
      title: "Bulk Orders",
      description: "Special pricing and services for wholesale and retail businesses",
      icon: <Users size={50} />,
      features: ["Volume Discounts", "Business Terms", "Quality Control", "Flexible Payment"]
    },
    {
      title: "Fast Shipping",
      description: "Reliable and quick delivery services across the globe",
      icon: <Truck size={50} />,
      features: ["Express Delivery", "Global Shipping", "Order Tracking", "Secure Packaging"]
    },
    {
      title: "Alterations",
      description: "Professional alteration services for perfect fitting",
      icon: <RefreshCw size={50} />,
      features: ["Size Adjustments", "Style Modifications", "Repair Services", "Quick Turnaround"]
    },
    {
      title: "Quality Assurance",
      description: "Rigorous quality control ensuring premium standards",
      icon: <Award size={50} />,
      features: ["Material Testing", "Craftsmanship Check", "Final Inspection", "Satisfaction Guarantee"]
    }
  ];

  const processes = [
    {
      step: "01",
      title: "Consultation",
      description: "Discuss your requirements and preferences with our experts"
    },
    {
      step: "02",
      title: "Design & Selection",
      description: "Choose fabrics, colors, and finalize the design specifications"
    },
    {
      step: "03",
      title: "Production",
      description: "Our skilled craftsmen begin the manufacturing process"
    },
    {
      step: "04",
      title: "Quality Check",
      description: "Rigorous quality control before final packaging"
    },
    {
      step: "05",
      title: "Delivery",
      description: "Fast and secure delivery to your doorstep"
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section 
        className="section-padding parallax d-flex align-items-center"
        style={{
          background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.pexels.com/photos/6765037/pexels-photo-6765037.jpeg?auto=compress&cs=tinysrgb&w=1920") center/cover',
          minHeight: '60vh',
          color: 'white'
        }}
      >
        <Container>
          <Row>
            <Col lg={8} className="mx-auto text-center">
              <h1 className="display-4 mb-4" data-aos="fade-up">Our Services</h1>
              <p className="lead" data-aos="fade-up" data-aos-delay="100">
                Comprehensive textile solutions tailored to meet all your fabric and garment needs
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <Container>
          <Row>
            <Col>
              <h2 className="section-title" data-aos="fade-up">What We Offer</h2>
              <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
                Professional services designed to exceed your expectations
              </p>
            </Col>
          </Row>
          <Row>
            {services.map((service, index) => (
              <Col lg={4} md={6} className="mb-4" key={index}>
                <Card 
                  className="card-custom h-100"
                  data-aos="fade-up"
                  data-aos-delay={100 * ((index % 3) + 1)}
                >
                  <Card.Body className="p-4 text-center">
                    <div className="mb-4" style={{ color: 'var(--primary-burgundy)' }}>
                      {service.icon}
                    </div>
                    <h4 className="mb-3">{service.title}</h4>
                    <p className="text-muted mb-4">{service.description}</p>
                    <ul className="list-unstyled">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="mb-2">
                          <small>• {feature}</small>
                        </li>
                      ))}
                    </ul>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Process Section */}
      <section className="section-padding" style={{ background: 'var(--light-gray)' }}>
        <Container>
          <Row>
            <Col>
              <h2 className="section-title" data-aos="fade-up">Our Process</h2>
              <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
                Simple steps to get your perfect textile solution
              </p>
            </Col>
          </Row>
          <Row>
            {processes.map((process, index) => (
              <Col lg={4} md={6} className="mb-4" key={index}>
                <Card 
                  className="card-custom h-100 text-center"
                  data-aos="fade-up"
                  data-aos-delay={100 * ((index % 3) + 1)}
                >
                  <Card.Body className="p-4">
                    <div 
                      className="display-1 fw-bold mb-3"
                      style={{ color: 'var(--primary-burgundy)', opacity: '0.2' }}
                    >
                      {process.step}
                    </div>
                    <h4 className="mb-3">{process.title}</h4>
                    <p className="text-muted">{process.description}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Pricing Plans */}
      <section className="section-padding">
        <Container>
          <Row>
            <Col>
              <h2 className="section-title" data-aos="fade-up">Service Packages</h2>
              <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
                Choose the package that best fits your needs
              </p>
            </Col>
          </Row>
          <Row>
            <Col lg={4} className="mb-4">
              <Card 
                className="card-custom h-100 text-center"
                data-aos="fade-up"
              >
                <Card.Body className="p-5">
                  <h4 className="mb-3">Basic</h4>
                  <div className="h2 mb-4" style={{ color: 'var(--primary-burgundy)' }}>
                    ₹2,999
                  </div>
                  <ul className="list-unstyled mb-4">
                    <li className="mb-2">• Basic Consultation</li>
                    <li className="mb-2">• Standard Tailoring</li>
                    <li className="mb-2">• 7-Day Delivery</li>
                    <li className="mb-2">• Email Support</li>
                  </ul>
                  <button className="btn-custom w-100">
                    Choose Basic
                  </button>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={4} className="mb-4">
              <Card 
                className="card-custom h-100 text-center"
                data-aos="fade-up"
                data-aos-delay="100"
                style={{ border: '3px solid var(--primary-burgundy)' }}
              >
                <Card.Body className="p-5">
                  <div className="badge bg-primary mb-3">Most Popular</div>
                  <h4 className="mb-3">Premium</h4>
                  <div className="h2 mb-4" style={{ color: 'var(--primary-burgundy)' }}>
                    ₹5,999
                  </div>
                  <ul className="list-unstyled mb-4">
                    <li className="mb-2">• Design Consultation</li>
                    <li className="mb-2">• Premium Tailoring</li>
                    <li className="mb-2">• 3-Day Delivery</li>
                    <li className="mb-2">• Priority Support</li>
                    <li className="mb-2">• Quality Guarantee</li>
                  </ul>
                  <button className="btn-custom w-100">
                    Choose Premium
                  </button>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={4} className="mb-4">
              <Card 
                className="card-custom h-100 text-center"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <Card.Body className="p-5">
                  <h4 className="mb-3">Enterprise</h4>
                  <div className="h2 mb-4" style={{ color: 'var(--primary-burgundy)' }}>
                    Custom
                  </div>
                  <ul className="list-unstyled mb-4">
                    <li className="mb-2">• Custom Solutions</li>
                    <li className="mb-2">• Bulk Orders</li>
                    <li className="mb-2">• Dedicated Manager</li>
                    <li className="mb-2">• Flexible Terms</li>
                    <li className="mb-2">• Volume Discounts</li>
                  </ul>
                  <button className="btn-custom w-100">
                    Contact Us
                  </button>
                </Card.Body>
              </Card>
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
              <h2 className="mb-4">Ready to Get Started?</h2>
              <p className="lead mb-4">
                Contact us today to discuss your textile needs and get a custom quote
              </p>
              <a href="/contact" className="btn-custom me-3">
                Get a Quote
              </a>
              <a href="/collections" className="btn-custom">
                View Collections
              </a>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Services;