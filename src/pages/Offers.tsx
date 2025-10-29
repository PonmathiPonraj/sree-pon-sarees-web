import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Tag, Gift, Clock, Star } from 'lucide-react';

const Offers: React.FC = () => {
  const offers = [
    {
      title: "Festival Special",
      discount: "Up to 50% OFF",
      description: "Celebrate the season with our exclusive festival collection",
      validUntil: "Dec 31, 2025",
      code: "FESTIVAL50",
      image: "https://images.pexels.com/photos/9159047/pexels-photo-9159047.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: <Gift size={40} />
    },
    {
      title: "Bulk Order Discount",
      discount: "25% OFF",
      description: "Perfect for retailers and bulk buyers",
      validUntil: "Ongoing",
      code: "BULK25",
      image: "https://images.pexels.com/photos/6765319/pexels-photo-6765319.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: <Tag size={40} />
    },
    {
      title: "New Customer Offer",
      discount: "30% OFF",
      description: "Welcome new customers with special pricing",
      validUntil: "Limited Time",
      code: "WELCOME30",
      image: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: <Star size={40} />
    },
    {
      title: "Flash Sale",
      discount: "40% OFF",
      description: "Limited time flash sale on selected items",
      validUntil: "48 Hours Only",
      code: "FLASH40",
      image: "https://images.pexels.com/photos/8838623/pexels-photo-8838623.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: <Clock size={40} />
    }
  ];

  const seasonalOffers = [
    {
      season: "Summer Collection",
      discount: "35% OFF",
      items: ["Cotton Sarees", "Linen Tops", "Casual Wear"],
      image: "https://images.pexels.com/photos/6764454/pexels-photo-6764454.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      season: "Wedding Season",
      discount: "20% OFF",
      items: ["Designer Sarees", "Premium Fabrics", "Custom Tailoring"],
      image: "https://images.pexels.com/photos/6765037/pexels-photo-6765037.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      season: "Festive Collection",
      discount: "45% OFF",
      items: ["Traditional Wear", "Ethnic Designs", "Embroidered Items"],
      image: "https://images.pexels.com/photos/6765036/pexels-photo-6765036.jpeg?auto=compress&cs=tinysrgb&w=800"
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
              <h1 className="display-4 mb-4" data-aos="fade-up">Special Offers</h1>
              <p className="lead" data-aos="fade-up" data-aos-delay="100">
                Discover amazing deals and exclusive discounts on our premium textile collections
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Current Offers */}
      <section className="section-padding">
        <Container>
          <Row>
            <Col>
              <h2 className="section-title" data-aos="fade-up">Current Offers</h2>
              <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
                Don't miss out on these limited-time deals
              </p>
            </Col>
          </Row>
          <Row>
            {offers.map((offer, index) => (
              <Col lg={6} className="mb-4" key={index}>
                <Card 
                  className="card-custom h-100"
                  data-aos="fade-up"
                  data-aos-delay={100 * ((index % 2) + 1)}
                >
                  <Card.Img
                    variant="top"
                    src={offer.image}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <Card.Body className="p-4">
                    <div className="d-flex align-items-center mb-3">
                      <div className="me-3" style={{ color: 'var(--primary-burgundy)' }}>
                        {offer.icon}
                      </div>
                      <div>
                        <h4 className="mb-1">{offer.title}</h4>
                        <h3 style={{ color: 'var(--primary-burgundy)' }}>
                          {offer.discount}
                        </h3>
                      </div>
                    </div>
                    <p className="text-muted mb-3">{offer.description}</p>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="badge bg-secondary">Code: {offer.code}</span>
                      <small className="text-muted">Valid until: {offer.validUntil}</small>
                    </div>
                    <button className="btn-custom w-100">
                      Claim Offer
                    </button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Seasonal Offers */}
      <section className="section-padding" style={{ background: 'var(--light-gray)' }}>
        <Container>
          <Row>
            <Col>
              <h2 className="section-title" data-aos="fade-up">Seasonal Collections</h2>
              <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
                Special discounts on seasonal collections
              </p>
            </Col>
          </Row>
          <Row>
            {seasonalOffers.map((offer, index) => (
              <Col lg={4} md={6} className="mb-4" key={index}>
                <Card 
                  className="card-custom h-100"
                  data-aos="fade-up"
                  data-aos-delay={100 * ((index % 3) + 1)}
                >
                  <Card.Img
                    variant="top"
                    src={offer.image}
                    style={{ height: '250px', objectFit: 'cover' }}
                  />
                  <Card.Body className="text-center">
                    <Card.Title className="mb-3">{offer.season}</Card.Title>
                    <h4 className="mb-3" style={{ color: 'var(--primary-burgundy)' }}>
                      {offer.discount}
                    </h4>
                    <ul className="list-unstyled text-muted mb-4">
                      {offer.items.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                    <button className="btn-custom">
                      Shop Now
                    </button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Newsletter Signup */}
      <section 
        className="section-padding parallax"
        style={{
          background: 'linear-gradient(rgba(139,21,56,0.9), rgba(44,95,93,0.9)), url("https://images.pexels.com/photos/6764454/pexels-photo-6764454.jpeg?auto=compress&cs=tinysrgb&w=1920") center/cover',
          color: 'white'
        }}
      >
        <Container>
          <Row>
            <Col lg={6} className="mx-auto text-center" data-aos="fade-up">
              <h2 className="mb-4">Never Miss a Deal!</h2>
              <p className="lead mb-4">
                Subscribe to our newsletter and be the first to know about exclusive offers
              </p>
              <div className="d-flex flex-column flex-md-row gap-3 justify-content-center">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email address"
                  style={{ maxWidth: '300px' }}
                />
                <button className="btn-custom">
                  Subscribe Now
                </button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Terms */}
      <section className="section-padding">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto">
              <Card className="card-custom" data-aos="fade-up">
                <Card.Body className="p-5">
                  <h3 className="mb-4">Terms & Conditions</h3>
                  <ul className="list-unstyled">
                    <li className="mb-2">• Offers are valid for a limited time only</li>
                    <li className="mb-2">• Cannot be combined with other offers</li>
                    <li className="mb-2">• Minimum purchase requirements may apply</li>
                    <li className="mb-2">• Valid for online and in-store purchases</li>
                    <li className="mb-2">• Discount codes are case-sensitive</li>
                    <li className="mb-2">• Sree Pon Sarees reserves the right to modify or cancel offers</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Offers;