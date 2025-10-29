import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { useParams } from 'react-router-dom';

const Collections: React.FC = () => {
  const { category } = useParams<{ category: string }>();

  const collections = {
    sarees: {
      title: "Elegant Sarees",
      subtitle: "Traditional and contemporary sarees for every occasion",
      items: [
        { name: "Silk Saree", price: "₹15,999", image: "https://images.pexels.com/photos/9159047/pexels-photo-9159047.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Cotton Saree", price: "₹8,999", image: "https://images.pexels.com/photos/8838623/pexels-photo-8838623.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Designer Saree", price: "₹25,999", image: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Party Saree", price: "₹18,999", image: "https://images.pexels.com/photos/6765319/pexels-photo-6765319.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Wedding Saree", price: "₹35,999", image: "https://images.pexels.com/photos/6764454/pexels-photo-6764454.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Casual Saree", price: "₹6,999", image: "https://images.pexels.com/photos/6765037/pexels-photo-6765037.jpeg?auto=compress&cs=tinysrgb&w=800" }
      ]
    },
    tops: {
      title: "Trendy Tops",
      subtitle: "Modern and stylish tops for contemporary women",
      items: [
        { name: "Casual Top", price: "₹2,999", image: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Formal Blouse", price: "₹4,999", image: "https://images.pexels.com/photos/7679663/pexels-photo-7679663.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Designer Top", price: "₹6,999", image: "https://images.pexels.com/photos/6765036/pexels-photo-6765036.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Party Top", price: "₹5,999", image: "https://images.pexels.com/photos/6764451/pexels-photo-6764451.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Summer Top", price: "₹3,999", image: "https://images.pexels.com/photos/9159047/pexels-photo-9159047.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Ethnic Top", price: "₹4,499", image: "https://images.pexels.com/photos/8838623/pexels-photo-8838623.jpeg?auto=compress&cs=tinysrgb&w=800" }
      ]
    },
    chudithars: {
      title: "Traditional Chudithars",
      subtitle: "Comfortable and elegant chudithars for daily wear",
      items: [
        { name: "Cotton Chudithar", price: "₹3,999", image: "https://images.pexels.com/photos/8838623/pexels-photo-8838623.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Silk Chudithar", price: "₹7,999", image: "https://images.pexels.com/photos/9159047/pexels-photo-9159047.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Designer Set", price: "₹9,999", image: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Casual Set", price: "₹2,999", image: "https://images.pexels.com/photos/6765319/pexels-photo-6765319.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Formal Set", price: "₹5,999", image: "https://images.pexels.com/photos/6764454/pexels-photo-6764454.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Party Wear", price: "₹8,999", image: "https://images.pexels.com/photos/6765037/pexels-photo-6765037.jpeg?auto=compress&cs=tinysrgb&w=800" }
      ]
    },
    shirts: {
      title: "Premium Shirts",
      subtitle: "High-quality shirts for professional and casual wear",
      items: [
        { name: "Formal Shirt", price: "₹3,999", image: "https://images.pexels.com/photos/6765036/pexels-photo-6765036.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Casual Shirt", price: "₹2,999", image: "https://images.pexels.com/photos/6764451/pexels-photo-6764451.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Designer Shirt", price: "₹5,999", image: "https://images.pexels.com/photos/7679663/pexels-photo-7679663.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Cotton Shirt", price: "₹2,499", image: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Linen Shirt", price: "₹4,999", image: "https://images.pexels.com/photos/9159047/pexels-photo-9159047.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Party Shirt", price: "₹6,999", image: "https://images.pexels.com/photos/8838623/pexels-photo-8838623.jpeg?auto=compress&cs=tinysrgb&w=800" }
      ]
    },
    leggings: {
      title: "Comfortable Leggings",
      subtitle: "Stretchable and comfortable leggings for all-day wear",
      items: [
        { name: "Cotton Leggings", price: "₹999", image: "https://images.pexels.com/photos/6765319/pexels-photo-6765319.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Yoga Leggings", price: "₹1,999", image: "https://images.pexels.com/photos/6764454/pexels-photo-6764454.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Designer Leggings", price: "₹2,999", image: "https://images.pexels.com/photos/6765037/pexels-photo-6765037.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Sports Leggings", price: "₹2,499", image: "https://images.pexels.com/photos/6765036/pexels-photo-6765036.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Printed Leggings", price: "₹1,499", image: "https://images.pexels.com/photos/6764451/pexels-photo-6764451.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "High-Waist Leggings", price: "₹1,799", image: "https://images.pexels.com/photos/7679663/pexels-photo-7679663.jpeg?auto=compress&cs=tinysrgb&w=800" }
      ]
    },
    shawls: {
      title: "Luxurious Shawls",
      subtitle: "Elegant shawls and wraps for all seasons",
      items: [
        { name: "Pashmina Shawl", price: "₹8,999", image: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Silk Shawl", price: "₹12,999", image: "https://images.pexels.com/photos/9159047/pexels-photo-9159047.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Wool Shawl", price: "₹6,999", image: "https://images.pexels.com/photos/8838623/pexels-photo-8838623.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Embroidered Shawl", price: "₹15,999", image: "https://images.pexels.com/photos/6765319/pexels-photo-6765319.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Designer Wrap", price: "₹9,999", image: "https://images.pexels.com/photos/6764454/pexels-photo-6764454.jpeg?auto=compress&cs=tinysrgb&w=800" },
        { name: "Casual Shawl", price: "₹4,999", image: "https://images.pexels.com/photos/6765037/pexels-photo-6765037.jpeg?auto=compress&cs=tinysrgb&w=800" }
      ]
    }
  };

  const currentCollection = category ? collections[category as keyof typeof collections] : null;

  if (category && !currentCollection) {
    return (
      <Container className="section-padding">
        <Row>
          <Col className="text-center">
            <h2>Collection Not Found</h2>
            <p>The requested collection could not be found.</p>
          </Col>
        </Row>
      </Container>
    );
  }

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
              <h1 className="display-4 mb-4" data-aos="fade-up">
                {currentCollection ? currentCollection.title : 'Our Collections'}
              </h1>
              <p className="lead" data-aos="fade-up" data-aos-delay="100">
                {currentCollection 
                  ? currentCollection.subtitle 
                  : 'Discover our complete range of premium textiles and garments'
                }
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Collections Grid */}
      <section className="section-padding">
        <Container>
          {currentCollection ? (
            <>
              <Row>
                <Col>
                  <h2 className="section-title" data-aos="fade-up">
                    {currentCollection.title}
                  </h2>
                </Col>
              </Row>
              <Row>
                {currentCollection.items.map((item, index) => (
                  <Col lg={4} md={6} className="mb-4" key={index}>
                    <Card 
                      className="card-custom"
                      data-aos="fade-up"
                      data-aos-delay={100 * ((index % 3) + 1)}
                    >
                      <Card.Img
                        variant="top"
                        src={item.image}
                        style={{ height: '300px', objectFit: 'cover' }}
                      />
                      <Card.Body className="text-center">
                        <Card.Title>{item.name}</Card.Title>
                        <Card.Text className="h5" style={{ color: 'var(--primary-burgundy)' }}>
                          {item.price}
                        </Card.Text>
                        <button className="btn-custom">
                          View Details
                        </button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </>
          ) : (
            <>
              <Row>
                <Col>
                  <h2 className="section-title" data-aos="fade-up">All Collections</h2>
                  <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
                    Browse through our diverse range of textile categories
                  </p>
                </Col>
              </Row>
              <Row>
                {Object.entries(collections).map(([key, collection], index) => (
                  <Col lg={4} md={6} className="mb-4" key={key}>
                    <Card 
                      className="card-custom"
                      data-aos="fade-up"
                      data-aos-delay={100 * ((index % 3) + 1)}
                    >
                      <Card.Img
                        variant="top"
                        src={collection.items[0].image}
                        style={{ height: '300px', objectFit: 'cover' }}
                      />
                      <Card.ImgOverlay className="card-img-overlay-custom">
                        <Card.Title className="text-white h3">
                          {collection.title}
                        </Card.Title>
                        <Card.Text className="text-white">
                          {collection.subtitle}
                        </Card.Text>
                        <a href={`/collections/${key}`} className="btn-custom">
                          Explore Collection
                        </a>
                      </Card.ImgOverlay>
                    </Card>
                  </Col>
                ))}
              </Row>
            </>
          )}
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
              <h2 className="mb-4">Need Custom Orders?</h2>
              <p className="lead mb-4">
                We offer custom tailoring and bulk orders for all our collections
              </p>
              <a href="/contact" className="btn-custom me-3">
                Contact Us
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

export default Collections;