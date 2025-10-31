import React from 'react';
import { Container } from 'react-bootstrap';

const TermsOfService: React.FC = () => {
  return (
    <section className="py-5 mt-5">
      <Container className="py-4">
        <h1 className="text-center mb-4 pb-2 border-bottom">Terms of Service</h1>
        <div className="mb-5">
          <h2 className="h3 mb-3">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the Sree Pon Sarees website, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must refrain from using our website or services.
          </p>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">2. Products and Services</h2>
          <p>
            We strive to present all products, descriptions, and images as accurately as possible. However, variations may occur due to differences in device displays or lighting conditions, and we cannot guarantee complete color accuracy.
          </p>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">3. Pricing and Payment</h2>
          <p>
            All product prices are listed in Indian Rupees (₹) and are subject to change without prior notice. Full payment must be completed at the time of purchase. We reserve the right to modify pricing, apply discounts, or update payment terms at our discretion.
          </p>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">4. Order Confirmation and Cancellation</h2>
          <p>
            All orders are subject to acceptance and availability. Sree Pon Sarees reserves the right to cancel or refuse any order at any time for reasons including, but not limited to, stock unavailability, inaccuracies in product details, or pricing errors. If your order is canceled after payment, a full refund will be issued to the original payment method.
          </p>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">5. Intellectual Property</h2>
          <p>
            All content on this website — including but not limited to text, images, graphics, logos, product designs, and software — is the exclusive property of Sree Pon Sarees and is protected under applicable copyright and intellectual property laws. Unauthorized use, reproduction, or distribution of this content is strictly prohibited.
          </p>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">6. Limitation of Liability</h2>
          <p>
            Sree Pon Sarees is not responsible for any direct, indirect, incidental, or consequential damages arising from your use of our website, products, or services. All purchases are made at your own discretion and risk, and we make no warranties beyond those expressly stated.
          </p>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">7. Governing Law</h2>
          <p>
            These Terms of Service and any disputes arising under them shall be governed by and interpreted in accordance with the laws of India. Any legal proceedings will be subject to the exclusive jurisdiction of the courts located in Tamil Nadu, India.
          </p>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">8. Contact Information</h2>
          <p className="mb-4">
            For any clarifications or inquiries about our Terms of Service, feel free to reach out to us at:
          </p>
          <div className="bg-light p-2 px-3 rounded-3 d-inline-block">
            <div className="mb-1">
              <strong>Email:</strong> <a href="mailto:sreeponsarees2011@gmail.com" className="text-decoration-none">sreeponsarees2011@gmail.com</a>
            </div>
            <div>
              <strong>Phone:</strong> <a href="tel:+919080545394" className="text-decoration-none">+91 90805 45394</a>
            </div>
          </div>
          <p className="text-muted text-center fst-italic mt-5">Last Updated: October 30, 2025</p>
        </div>
      </Container>
    </section>
  );
};

export default TermsOfService;
