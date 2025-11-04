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
                A proud legacy of fine textile artistry, perfected through two decades of dedication and craftsmanship.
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
              <h2 className="mb-4">Crafting Excellence Since 2011</h2>
              <p className="mb-4 text-justify">
                We began our journey in 2011 by manufacturing and selling petticoats (inskirts) and nighties, sourcing them from the manufacturing hub in Pandra and selling at a small profit. Within a few years, we expanded to include sarees, men's wear, and other collections, growing from a small home-based business into a trusted medium-scale enterprise.
              </p>
              <p className="mb-4 text-justify">
                By our sixth year, we had set up a proper shop with tax registration and GST. Even today, we proudly operate from our own home, offering high-quality and affordable products for both men and women while maintaining a personal, community-focused approach.
              </p>
              <p className="mb-4 text-justify">
                We source our products directly from manufacturing centers and reputed wholesalers to ensure the best value and quality. During festivals, we offer special discounts, and throughout the year, our loyal customers enjoy exclusive offers. We also take pride in supporting underprivileged people by sharing a portion of our earnings with those in need.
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
      <section className="py-4">
        <Container>
          <Row className="g-4">
            <Col lg={6}>
              <Card className="h-100 border-0 shadow-sm" data-aos="fade-up">
                <Card.Body className="p-4 text-center">
                  <div className="mb-3" style={{ color: 'var(--primary-burgundy)' }}>
                    <Award size={40} />
                  </div>
                  <h4 className="mb-3">Our Mission</h4>
                  <p className="mb-0">
                    To offer a wide range of quality garments at fair prices, sourced from trusted manufacturers and wholesalers. We focus on customer satisfaction through comfort, personal service, and integrity, while supporting our community and helping those in need.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={6}>
              <Card className="h-100 border-0 shadow-sm" data-aos="fade-up" data-aos-delay="100">
                <Card.Body className="p-4 text-center">
                  <div className="mb-3" style={{ color: 'var(--primary-teal)' }}>
                    <Globe size={40} />
                  </div>
                  <h4 className="mb-3">Our Vision</h4>
                  <p className="mb-0">
                    To be a trusted family-owned business that offers high-quality, affordable clothing for men and women — blending traditional style with modern comfort, and creating lasting relationships with every customer we serve.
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