import React, { useState } from 'react';
import { Container, Row, Col, Modal } from 'react-bootstrap';
import { X } from 'lucide-react';

const Gallery: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string>('');

  const galleryImages = [
    {
      src: "https://images.pexels.com/photos/9159047/pexels-photo-9159047.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Elegant Saree Collection",
      category: "Sarees"
    },
    {
      src: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Designer Tops",
      category: "Tops"
    },
    {
      src: "https://images.pexels.com/photos/8838623/pexels-photo-8838623.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Traditional Chudithars",
      category: "Chudithars"
    },
    {
      src: "https://images.pexels.com/photos/6765319/pexels-photo-6765319.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Premium Fabrics",
      category: "Fabrics"
    },
    {
      src: "https://images.pexels.com/photos/6764454/pexels-photo-6764454.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Textile Patterns",
      category: "Patterns"
    },
    {
      src: "https://images.pexels.com/photos/6765037/pexels-photo-6765037.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Craftsmanship",
      category: "Process"
    },
    {
      src: "https://images.pexels.com/photos/6765036/pexels-photo-6765036.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Workshop",
      category: "Workshop"
    },
    {
      src: "https://images.pexels.com/photos/6764451/pexels-photo-6764451.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Quality Control",
      category: "Quality"
    },
    {
      src: "https://images.pexels.com/photos/7679663/pexels-photo-7679663.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Modern Designs",
      category: "Designs"
    }
  ];

  const handleImageClick = (imageSrc: string) => {
    setSelectedImage(imageSrc);
    setShowModal(true);
  };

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
              <h1 className="display-4 mb-4" data-aos="fade-up">Our Gallery</h1>
              <p className="lead" data-aos="fade-up" data-aos-delay="100">
                Explore our stunning collection of textiles, craftsmanship, and creative designs
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding">
        <Container>
          <Row>
            <Col>
              <h2 className="section-title" data-aos="fade-up">Visual Journey</h2>
              <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
                Discover the artistry and craftsmanship behind our textile creations
              </p>
            </Col>
          </Row>
          <Row>
            {galleryImages.map((image, index) => (
              <Col lg={4} md={6} key={index}>
                <div 
                  className="gallery-item"
                  data-aos="fade-up"
                  data-aos-delay={100 * ((index % 3) + 1)}
                  onClick={() => handleImageClick(image.src)}
                >
                  <img 
                    src={image.src} 
                    alt={image.alt}
                  />
                  <div className="gallery-overlay">
                    <div>
                      <h5>{image.category}</h5>
                      <p>{image.alt}</p>
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Call to Action */}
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
              <h2 className="mb-4">Love What You See?</h2>
              <p className="lead mb-4">
                Explore our collections and find the perfect textiles for your needs
              </p>
              <a href="/collections" className="btn-custom me-3">
                Browse Collections
              </a>
              <a href="/contact" className="btn-custom">
                Contact Us
              </a>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Image Modal */}
      <Modal 
        show={showModal} 
        onHide={() => setShowModal(false)} 
        size="lg" 
        centered
      >
        <Modal.Header className="border-0">
          <button
            type="button"
            className="btn-close"
            onClick={() => setShowModal(false)}
            style={{ 
              background: 'var(--primary-burgundy)',
              borderRadius: '50%',
              padding: '10px'
            }}
          >
            <X color="white" size={20} />
          </button>
        </Modal.Header>
        <Modal.Body className="p-0">
          <img 
            src={selectedImage} 
            alt="Gallery Image"
            className="img-fluid w-100"
          />
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Gallery;