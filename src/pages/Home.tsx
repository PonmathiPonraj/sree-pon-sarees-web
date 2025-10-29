import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Sparkles, Award, Users, Truck } from 'lucide-react';

const Home: React.FC = () => {
  const features = [
    {
      icon: <Sparkles size={40} />,
      title: "Premium Quality",
      description: "Handpicked fabrics and materials for superior quality and comfort"
    },
    {
      icon: <Award size={40} />,
      title: "Secure Shopping",
      description: "100% secure payment processing and buyer protection guarantee"
    },
    {
      icon: <Users size={40} />,
      title: "Exclusive Collections",
      description: "Carefully curated sarees and apparel that bring together the finest designs from trusted sources"
    },
    {
      icon: <Truck size={40} />,
      title: "Fast Delivery",
      description: "Quick and secure delivery to your doorstep within 2–3 business days"
    }
  ];

  const collections = [
    {
      title: "Sarees",
      image: "https://images.pexels.com/photos/9159047/pexels-photo-9159047.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/collections/sarees"
    },
    {
      title: "Tops",
      image: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/collections/tops"
    },
    {
      title: "Chudithars",
      image: "https://images.pexels.com/photos/8838623/pexels-photo-8838623.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/collections/chudithars"
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <Row>
            <Col className="hero-content" data-aos="fade-up">
              <h1 className="hero-title">Elegance in Every Thread</h1>
              <p className="hero-subtitle">
                Threads of Tradition, Woven with Love and Joy
              </p>
              <Link to="/collections" className="btn-custom">
                Explore Collections
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="section-padding" style={{ background: 'var(--light-gray)' }}>
        <Container>
          <Row>
            <Col>
              <h2 className="section-title" data-aos="fade-up">Why Choose Us</h2>
              <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
                We're committed to providing exceptional quality, service, and style in every collection we offer.
              </p>
            </Col>
          </Row>
          <Row>
            {features.map((feature, index) => (
              <Col lg={3} md={6} className="mb-4" key={index}>
                <Card 
                  className="card-custom text-center h-100" 
                  data-aos="fade-up" 
                  data-aos-delay={100 * (index + 1)}
                >
                  <Card.Body className="p-4">
                    <div className="text-center mb-3" style={{ color: 'var(--primary-burgundy)' }}>
                      {feature.icon}
                    </div>
                    <h5>{feature.title}</h5>
                    <p className="text-muted">{feature.description}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Featured Collections */}
      <section className="section-padding">
        <Container>
          <Row>
            <Col>
              <h2 className="section-title" data-aos="fade-up">Featured Collections</h2>
              <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
                Explore our most popular and trending textile collections
              </p>
            </Col>
          </Row>
          <Row>
            {collections.map((collection, index) => (
              <Col lg={4} md={6} className="mb-4" key={index}>
                <Card 
                  className="card-custom" 
                  data-aos="fade-up" 
                  data-aos-delay={100 * (index + 1)}
                >
                  <Card.Img
                    variant="top"
                    src={collection.image}
                    style={{ height: '300px', objectFit: 'cover' }}
                  />
                  <Card.ImgOverlay className="card-img-overlay-custom">
                    <Card.Title className="text-white h3">{collection.title}</Card.Title>
                    <Link to={collection.link} className="btn-custom">
                      View Collection
                    </Link>
                  </Card.ImgOverlay>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section 
        className="section-padding parallax" 
        style={{
          background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.pexels.com/photos/6764454/pexels-photo-6764454.jpeg?auto=compress&cs=tinysrgb&w=1920") center/cover',
          color: 'white'
        }}
      >
        <Container>
          <Row>
            <Col className="text-center" data-aos="fade-up">
              <h2 className="mb-4">Ready to Experience Premium Quality?</h2>
              <p className="lead mb-4">
                Join thousands of satisfied customers who trust us for their textile needs
              </p>
              <Link to="/contact" className="btn-custom me-3">
                Get in Touch
              </Link>
              <Link to="/offers" className="btn-custom">
                View Offers
              </Link>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Home;