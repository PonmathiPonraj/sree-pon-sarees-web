import React from 'react';
import { Container } from 'react-bootstrap';

const PrivacyPolicy: React.FC = () => {
  return (
    <section className="py-5 mt-5">
      <Container className="py-4">
        <h1 className="text-center mb-4 pb-2 border-bottom">Privacy Policy</h1>
        <div className="mb-5">
          <h2>1. Introduction</h2>
          <p>
            Welcome to Sree Pon Sarees. Your privacy is important to us. This Privacy Policy describes how we collect, use, and protect your personal information when you visit or make a purchase from our website. By using our services, you agree to the terms of this policy.
          </p>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">2. Information We Collect</h2>
          <p>We may collect the following personal details that you voluntarily provide:</p>
          <ul>
            <li>Full Name, Email Address, and Phone Number</li>
            <li>Shipping and Billing Addresses</li>
            <li>Payment and Transaction Information</li>
            <li>Order details, Preferences, and Purchase History</li>
          </ul>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">3. How We Use Your Information?</h2>
          <p>The information we collect is used to:</p>
          <ul>
            <li>Process, confirm, and deliver your orders</li>
            <li>Communicate with you regarding your purchases or inquiries</li>
            <li>Enhance our products, services, and website experience</li>
            <li>Send you offers, updates, and promotional messages (only if you have provided consent)</li>
          </ul>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">4. Data Security</h2>
          <p>
            We take reasonable technical and organizational measures to safeguard your personal data. While we strive to ensure complete security, please note that no online data transmission or storage method can be guaranteed to be entirely secure.
          </p>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">5. Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access the personal information we hold about you</li>
            <li>Request corrections or deletion of your data</li>
            <li>Opt out of receiving promotional communications at any time</li>
            <li>Withdraw your consent for data processing</li>
          </ul>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">6. Contact Us</h2>
          <p className="mb-4">
            If you have questions, concerns, or requests regarding this Privacy Policy, please reach out to us at:
          </p>
          <div className="bg-light p-2 px-3 rounded-3 d-inline-block">
            <div className="mb-1">
              <strong>Email:</strong> <a href="mailto:sreeponsarees2011@gmail.com" className="text-decoration-none">sreeponsarees2011@gmail.com</a>
            </div>
            <div>
              <strong>Phone:</strong> <a href="tel:+919080545394" className="text-decoration-none">+91 90805 45394</a>
            </div>
          </div>
          <p className="text-muted text-center fst-italic mt-5">Last Updated: October 31, 2025</p>
        </div>
      </Container>
    </section>
  );
};

export default PrivacyPolicy;
