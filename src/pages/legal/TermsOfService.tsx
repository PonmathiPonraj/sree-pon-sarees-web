import React from 'react';
import { Container } from 'react-bootstrap';

const TermsOfService: React.FC = () => {
  return (
    <section className="section-padding">
      <Container>
        <h1 className="mb-4">Terms of Service</h1>
        <div className="legal-content">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using the Sree Pon Sarees website, you accept and agree to be bound by these Terms of Service.
            If you do not agree to these terms, please do not use our website.
          </p>

          <h2>2. Products and Services</h2>
          <p>
            We make every effort to display our products as accurately as possible. However, we cannot guarantee that your
            device's display of any color will be accurate.
          </p>

          <h2>3. Pricing and Payment</h2>
          <p>
            All prices are in Indian Rupees (₹). We reserve the right to change prices at any time without notice.
            Payment must be made at the time of purchase.
          </p>

          <h2>4. Order Acceptance and Cancellation</h2>
          <p>
            We reserve the right to refuse or cancel any order for any reason, including limitations on quantities
            available for purchase, inaccuracies, or errors in product or pricing information.
          </p>

          <h2>5. Intellectual Property</h2>
          <p>
            All content included on this site, such as text, graphics, logos, images, and software, is the property of
            Sree Pon Sarees and protected by copyright laws.
          </p>

          <h2>6. Limitation of Liability</h2>
          <p>
            Sree Pon Sarees shall not be liable for any direct, indirect, incidental, or consequential damages resulting
            from the use or inability to use our products or services.
          </p>

          <h2>7. Governing Law</h2>
          <p>
            These Terms of Service and any separate agreements shall be governed by and construed in accordance with the
            laws of India.
          </p>

          <h2>8. Contact Information</h2>
          <p>
            Questions about the Terms of Service should be sent to us at:
            <br />
            Email: sreeponsarees2011@gmail.com
            <br />
            Phone: +91 90805 45394
          </p>

          <p className="mt-4">Last Updated: October 30, 2025</p>
        </div>
      </Container>
    </section>
  );
};

export default TermsOfService;
