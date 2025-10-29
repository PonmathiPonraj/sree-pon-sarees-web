import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog: React.FC = () => {
  const blogPosts = [
    {
      title: "The Art of Handwoven Textiles",
      excerpt: "Discover the intricate process behind our handwoven textiles and the skilled artisans who create them.",
      image: "https://images.pexels.com/photos/6765037/pexels-photo-6765037.jpeg?auto=compress&cs=tinysrgb&w=800",
      author: "Priya Sharma",
      date: "December 15, 2024",
      category: "Craftsmanship",
      readTime: "5 min read"
    },
    {
      title: "Sustainable Fashion: Our Commitment",
      excerpt: "Learn about our sustainable practices and how we're contributing to a greener fashion industry.",
      image: "https://images.pexels.com/photos/6765319/pexels-photo-6765319.jpeg?auto=compress&cs=tinysrgb&w=800",
      author: "Rajesh Kumar",
      date: "December 10, 2024",
      category: "Sustainability",
      readTime: "4 min read"
    },
    {
      title: "Traditional Saree Draping Styles",
      excerpt: "Explore different regional saree draping styles and their cultural significance.",
      image: "https://images.pexels.com/photos/9159047/pexels-photo-9159047.jpeg?auto=compress&cs=tinysrgb&w=800",
      author: "Meera Patel",
      date: "December 5, 2024",
      category: "Fashion Guide",
      readTime: "6 min read"
    },
    {
      title: "Care Guide for Premium Fabrics",
      excerpt: "Essential tips to maintain the quality and longevity of your premium textile purchases.",
      image: "https://images.pexels.com/photos/6764454/pexels-photo-6764454.jpeg?auto=compress&cs=tinysrgb&w=800",
      author: "Amit Singh",
      date: "November 30, 2024",
      category: "Care Tips",
      readTime: "3 min read"
    },
    {
      title: "Color Psychology in Fashion",
      excerpt: "Understanding how colors affect mood and perception in fashion and textile choices.",
      image: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800",
      author: "Kavitha Reddy",
      date: "November 25, 2024",
      category: "Fashion Psychology",
      readTime: "4 min read"
    },
    {
      title: "Upcoming Fashion Trends 2025",
      excerpt: "Get ahead of the curve with our predictions for the hottest textile and fashion trends.",
      image: "https://images.pexels.com/photos/8838623/pexels-photo-8838623.jpeg?auto=compress&cs=tinysrgb&w=800",
      author: "Sneha Gupta",
      date: "November 20, 2024",
      category: "Trends",
      readTime: "7 min read"
    }
  ];

  const categories = [
    "All Posts",
    "Craftsmanship",
    "Sustainability",
    "Fashion Guide",
    "Care Tips",
    "Fashion Psychology",
    "Trends"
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
              <h1 className="display-4 mb-4" data-aos="fade-up">Our Blog</h1>
              <p className="lead" data-aos="fade-up" data-aos-delay="100">
                Insights, trends, and stories from the world of textiles and fashion
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Categories */}
      <section className="py-5" style={{ background: 'var(--light-gray)' }}>
        <Container>
          <Row>
            <Col>
              <div className="d-flex flex-wrap justify-content-center gap-3" data-aos="fade-up">
                {categories.map((category, index) => (
                  <button
                    key={index}
                    className={`btn ${index === 0 ? 'btn-custom' : 'btn-outline-secondary'} rounded-pill`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Featured Post */}
      <section className="section-padding">
        <Container>
          <Row>
            <Col>
              <h2 className="section-title" data-aos="fade-up">Featured Article</h2>
            </Col>
          </Row>
          <Row>
            <Col lg={8} className="mx-auto">
              <Card className="blog-card" data-aos="fade-up">
                <Card.Img
                  variant="top"
                  src={blogPosts[0].image}
                  style={{ height: '400px', objectFit: 'cover' }}
                />
                <Card.Body className="p-5">
                  <div className="d-flex align-items-center mb-3">
                    <span className="badge bg-primary me-2">{blogPosts[0].category}</span>
                    <small className="text-muted">{blogPosts[0].readTime}</small>
                  </div>
                  <h3 className="mb-3">{blogPosts[0].title}</h3>
                  <p className="text-muted mb-4">{blogPosts[0].excerpt}</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center">
                      <User size={16} className="me-2" />
                      <small className="blog-meta me-3">{blogPosts[0].author}</small>
                      <Calendar size={16} className="me-2" />
                      <small className="blog-meta">{blogPosts[0].date}</small>
                    </div>
                    <button className="btn-custom">
                      Read More <ArrowRight size={16} className="ms-2" />
                    </button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Blog Grid */}
      <section className="section-padding" style={{ background: 'var(--light-gray)' }}>
        <Container>
          <Row>
            <Col>
              <h2 className="section-title" data-aos="fade-up">Latest Articles</h2>
              <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
                Stay updated with the latest trends and insights
              </p>
            </Col>
          </Row>
          <Row>
            {blogPosts.slice(1).map((post, index) => (
              <Col lg={4} md={6} className="mb-4" key={index}>
                <Card 
                  className="blog-card h-100"
                  data-aos="fade-up"
                  data-aos-delay={100 * ((index % 3) + 1)}
                >
                  <Card.Img
                    variant="top"
                    src={post.image}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <Card.Body className="p-4">
                    <div className="d-flex align-items-center mb-3">
                      <span className="badge bg-secondary me-2">{post.category}</span>
                      <small className="text-muted">{post.readTime}</small>
                    </div>
                    <h5 className="mb-3">{post.title}</h5>
                    <p className="text-muted mb-4" style={{ fontSize: '0.9rem' }}>
                      {post.excerpt}
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <div className="d-flex align-items-center mb-1">
                          <User size={14} className="me-2" />
                          <small className="blog-meta">{post.author}</small>
                        </div>
                        <div className="d-flex align-items-center">
                          <Calendar size={14} className="me-2" />
                          <small className="blog-meta">{post.date}</small>
                        </div>
                      </div>
                      <button className="btn btn-outline-primary btn-sm">
                        Read More
                      </button>
                    </div>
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
              <h2 className="mb-4">Stay Updated</h2>
              <p className="lead mb-4">
                Subscribe to our blog newsletter and never miss our latest articles
              </p>
              <div className="d-flex flex-column flex-md-row gap-3 justify-content-center">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email address"
                  style={{ maxWidth: '300px' }}
                />
                <button className="btn-custom">
                  Subscribe
                </button>
              </div>
              <p className="mt-3 small opacity-75">
                Join 5,000+ readers who get our weekly textile insights
              </p>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Blog;