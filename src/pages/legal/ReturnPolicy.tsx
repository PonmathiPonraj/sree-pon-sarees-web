import React from 'react';
import { Container } from 'react-bootstrap';

const ReturnPolicy: React.FC = () => {
  return (
    <section className="py-5 mt-5">
      <Container className="py-4">
        <h1 className="text-center mb-4 pb-2 border-bottom">Return & Exchange Policy</h1>
        <div className="mb-5">
          <h2 className="h3 mb-3">1. Returns</h2>
          <p>
            At Sree Pon Sarees, your satisfaction is our priority. If you are not completely happy with your purchase, you may return eligible items within 7 days of delivery for a refund or replacement, subject to the conditions below.
          </p>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">2. Eligibility for Returns</h2>
          <p>To be eligible for a return, your item must be:</p>
          <ul>
            <li>Unworn, unused, and in its original condition</li>
            <li>In the original packaging with all tags attached</li>
            <li>Accompanied by the original receipt or proof of purchase</li>
          </ul>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">3. Non-Returnable Items</h2>
          <p>The following items cannot be returned or exchanged:</p>
          <ul>
            <li>Items marked as "Final Sale" or "Non-Returnable"</li>
            <li>Personalized or made-to-order items</li>
            <li>Items that have been worn, washed, or altered</li>
            <li>Gift cards</li>
          </ul>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">4. Return Process</h2>
          <ol>
            <li>Contact our customer service to initiate a return</li>
            <li>Package the item securely in its original packaging</li>
            <li>Include the original receipt or proof of purchase</li>
            <li>Ship the item to the address provided by our customer service</li>
          </ol>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">5. Refunds</h2>
          <p>
            After we receive and inspect your return, we will notify you of the refund status. Approved refunds will be processed to your original payment method within 5 - 7 business days. Please note that your bank or payment provider may take additional time to reflect the amount.
          </p>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">6. Exchanges</h2>
          <p>
            We currently do not support direct exchanges. If you wish to exchange an item, please return it for a refund and place a new order for your preferred product.
          </p>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">7. Damaged or Defective Items</h2>
          <p>
            If your order arrives damaged, defective, or incorrect, please notify us within 48 hours of delivery. We will arrange a return pickup and issue a replacement or full refund, depending on your preference.
          </p>

        </div>
        <div className="mb-5">
          <h2 className="h3 mb-3">8. Contact Us</h2>
          <p className="mb-4">
            For any questions or assistance regarding returns, refunds, or exchanges, please reach out to us at:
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

export default ReturnPolicy;
