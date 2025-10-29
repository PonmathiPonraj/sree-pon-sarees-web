import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Award, Heart, Globe, Users } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { number: '25+', label: 'Years of Experience', icon: <Award size={30} /> },
    { number: '10,000+', label: 'Happy Customers', icon: <Users size={30} /> },
    { number: '50+', label: 'Countries Served', icon: <Globe size={30} /> },
    { number: '100%', label: 'Customer Satisfaction', icon: <Heart size={30} /> }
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
              <h1 className="display-4 mb-4" data-aos="fade-up">Our Story</h1>
              <p className="lead" data-aos="fade-up" data-aos-delay="100">
                A legacy of excellence in textile craftsmanship spanning over two decades
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* About Content */}
      <section className="section-padding">
        <Container>
          <Row className="align-items-center mb-5">
            <Col lg={6} data-aos="fade-right">
              <h2 className="mb-4">Crafting Excellence Since 1999</h2>
              <p className="lead mb-4">
                At Sree Pon Sarees, we believe that every thread tells a story. Founded with a 
                passion for quality and craftsmanship, we have been serving customers worldwide 
                with premium textiles and garments.
              </p>
              <p className="mb-4">
                Our journey began in a small workshop with a vision to create textiles that 
                combine traditional techniques with modern design sensibilities. Today, we're 
                proud to be a trusted name in the textile industry, serving customers across 
                the globe.
              </p>
              <p>
                Every piece that leaves our facility is a testament to our commitment to quality, 
                sustainability, and customer satisfaction.
              </p>
            </Col>
            <Col lg={6} data-aos="fade-left">
              <img 
                src="https://images.pexels.com/photos/6765036/pexels-photo-6765036.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Our Workshop"
                className="img-fluid rounded shadow-lg"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="section-padding" style={{ background: 'var(--light-gray)' }}>
        <Container>
          <Row>
            <Col>
              <h2 className="section-title" data-aos="fade-up">Our Achievements</h2>
              <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
                Numbers that reflect our commitment to excellence
              </p>
            </Col>
          </Row>
          <Row>
            {stats.map((stat, index) => (
              <Col lg={3} md={6} className="mb-4" key={index}>
                <Card 
                  className="card-custom text-center h-100"
                  data-aos="fade-up"
                  data-aos-delay={100 * (index + 1)}
                >
                  <Card.Body className="p-4">
                    <div className="text-center mb-3" style={{ color: 'var(--primary-burgundy)' }}>
                      {stat.icon}
                    </div>
                    <h3 className="mb-2" style={{ color: 'var(--primary-burgundy)' }}>
                      {stat.number}
                    </h3>
                    <p className="text-muted mb-0">{stat.label}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <Container>
          <Row>
            <Col lg={6} className="mb-5">
              <Card className="card-custom h-100" data-aos="fade-up">
                <Card.Body className="p-5 text-center">
                  <div className="mb-4" style={{ color: 'var(--primary-burgundy)' }}>
                    <Award size={50} />
                  </div>
                  <h3 className="mb-3">Our Mission</h3>
                  <p>
                    To provide exceptional quality textiles and garments that exceed 
                    customer expectations while maintaining sustainable and ethical 
                    practices throughout our supply chain.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={6}>
              <Card className="card-custom h-100" data-aos="fade-up" data-aos-delay="100">
                <Card.Body className="p-5 text-center">
                  <div className="mb-4" style={{ color: 'var(--primary-teal)' }}>
                    <Globe size={50} />
                  </div>
                  <h3 className="mb-3">Our Vision</h3>
                  <p>
                    To be the global leader in textile innovation, known for our 
                    commitment to quality, sustainability, and customer satisfaction, 
                    while preserving traditional craftsmanship for future generations.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Team CTA */}
      <section 
        className="section-padding parallax"
        style={{
          background: 'linear-gradient(rgba(139,21,56,0.9), rgba(44,95,93,0.9)), url("https://images.pexels.com/photos/6764451/pexels-photo-6764451.jpeg?auto=compress&cs=tinysrgb&w=1920") center/cover',
          color: 'white'
        }}
      >
        <Container>
          <Row>
            <Col className="text-center" data-aos="fade-up">
              <h2 className="mb-4">Join Our Journey</h2>
              <p className="lead mb-4">
                Experience the difference that passion and expertise make in every thread
              </p>
              <a href="/contact" className="btn-custom">
                Get in Touch
              </a>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default About;