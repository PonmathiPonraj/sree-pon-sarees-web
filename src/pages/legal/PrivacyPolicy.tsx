import React from 'react';
import { Container } from 'react-bootstrap';

const PrivacyPolicy: React.FC = () => {
  return (
    <section className="section-padding">
      <Container>
        <h1 className="mb-4">Privacy Policy</h1>
        <div className="legal-content">
          <h2>1. Introduction</h2>
          <p>
            Welcome to Sree Pon Sarees. We are committed to protecting your personal information and your right to privacy.
            This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website.
          </p>

          <h2>2. Information We Collect</h2>
          <p>We may collect personal information that you voluntarily provide to us including:</p>
          <ul>
            <li>Contact information (name, email, phone number)</li>
            <li>Shipping and billing addresses</li>
            <li>Payment information</li>
            <li>Order history and preferences</li>
          </ul>

          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Process and fulfill your orders</li>
            <li>Communicate with you about your orders</li>
            <li>Improve our products and services</li>
            <li>Send promotional emails (with your consent)</li>
          </ul>

          <h2>4. Data Security</h2>
          <p>
            We implement appropriate security measures to protect your personal information.
            However, no method of transmission over the Internet is 100% secure.
          </p>

          <h2>5. Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access your personal data</li>
            <li>Request correction or deletion</li>
            <li>Opt-out of marketing communications</li>
            <li>Withdraw consent</li>
          </ul>

          <h2>6. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at:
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

export default PrivacyPolicy;
